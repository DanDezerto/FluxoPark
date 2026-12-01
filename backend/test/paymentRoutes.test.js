const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const supertest = require("supertest");
const {signToken} = require("../token");

const tempDirectory = fs.mkdtempSync(path.join(os.tmpdir(), "fluxopark-payment-api-"));
const databaseFile = path.join(tempDirectory, "db.json");
fs.writeFileSync(databaseFile, JSON.stringify({
	parkings:[{
		id:"parking-test",
		name:"Estacionamento Teste",
		pixKeyType:"cnpj",
		pixKey:"04252011000110",
		rateTierLimits:{first:1, second:4},
		hourlyRates:{Descoberta:{upTo1Hour:10, upTo4Hours:8, over4Hours:6}}
	}],
	spots:[{id:"spot-test", parkingId:"parking-test", label:"A01", type:"Descoberta", features:["Descoberta"]}],
	reservations:[],
	payments:[],
	paymentEvents:[],
	users:[],
	administrators:[],
	parkingAccounts:[],
	paymentMethods:[]
}));

process.env.DB_FILE = databaseFile;
process.env.JWT_SECRET = "test-payment-jwt-secret-that-is-never-used-outside-tests";
process.env.NODE_ENV = "test";
process.env.PAYMENT_SIMULATOR_ENABLED = "true";
const app = require("../server");
const driverToken = signToken({id:"driver-test"}, "driver");
const otherDriverToken = signToken({id:"other-driver"}, "driver");
const request = supertest(app);

test.after(() => {
	fs.rmSync(tempDirectory, {recursive:true, force:true});
});

test("checkout requires a driver and simulates payment without allowing direct payment writes", async () => {
	const config = await request.get("/api/payment-config");
	assert.deepEqual(config.body, {providerConfigured:false, simulatorEnabled:true});

	const directReservation = await request.post("/api/reservations")
		.set("Authorization", `Bearer ${driverToken}`)
		.send({code:"FP-BYPASS"});
	assert.equal(directReservation.status, 405);

	const directPayment = await request.post("/api/payments")
		.set("Authorization", `Bearer ${driverToken}`)
		.send({status:"paid"});
	assert.equal(directPayment.status, 405);

	const now = Date.now();
	const checkoutResponse = await request.post("/api/checkout-sessions")
		.set("Authorization", `Bearer ${driverToken}`)
		.send({
			idempotencyKey:"FP-ROUTE001",
			paymentMethod:"pix",
			reservation:{
				code:"FP-ROUTE001",
				parkingId:"parking-test",
				spotId:"spot-test",
				startAt:new Date(now + 60 * 60 * 1000).toISOString(),
				endAt:new Date(now + 150 * 60 * 1000).toISOString()
			}
		});
	assert.equal(checkoutResponse.status, 201);
	assert.equal(checkoutResponse.body.payment.amount, 12);
	assert.equal(checkoutResponse.body.reservation.status, "awaiting_payment");

	const hiddenPayment = await request.get(`/api/payments/${checkoutResponse.body.payment.id}`)
		.set("Authorization", `Bearer ${otherDriverToken}`);
	assert.equal(hiddenPayment.status, 404);

	const stolenCheckout = await request.post("/api/checkout-sessions")
		.set("Authorization", `Bearer ${otherDriverToken}`)
		.send({
			idempotencyKey:"FP-ROUTE001",
			paymentMethod:"pix",
			reservation:{code:"FP-ROUTE001", parkingId:"parking-test", spotId:"spot-test"}
		});
	assert.equal(stolenCheckout.status, 409);

	const stolenSimulation = await request.post(`/api/payments/${checkoutResponse.body.payment.id}/simulate`)
		.set("Authorization", `Bearer ${otherDriverToken}`)
		.send({status:"paid"});
	assert.equal(stolenSimulation.status, 404);

	const simulated = await request.post(`/api/payments/${checkoutResponse.body.payment.id}/simulate`)
		.set("Authorization", `Bearer ${driverToken}`)
		.send({status:"paid"});
	assert.equal(simulated.status, 200);
	assert.equal(simulated.body.status, "paid");

	const reservation = await request.get(`/api/reservations/${checkoutResponse.body.reservation.id}`)
		.set("Authorization", `Bearer ${driverToken}`);
	assert.equal(reservation.body.status, "confirmed");
	assert.equal(reservation.body.paymentStatus, "simulated_paid");
});
