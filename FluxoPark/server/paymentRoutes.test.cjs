const test = require("node:test");
const assert = require("node:assert/strict");
const {spawn} = require("node:child_process");
const fs = require("node:fs");
const net = require("node:net");
const os = require("node:os");
const path = require("node:path");

const root = path.resolve(__dirname, "../..");
let apiProcess;
let apiUrl;
let databaseDirectory;
let serverOutput = "";

async function findOpenPort() {
	const socket = net.createServer();
	await new Promise((resolve, reject) => {
		socket.once("error", reject);
		socket.listen(0, "127.0.0.1", resolve);
	});
	const port = socket.address().port;
	await new Promise(resolve => socket.close(resolve));
	return port;
}

async function waitForApi() {
	for (let attempt = 0; attempt < 50; attempt += 1) {
		if (apiProcess.exitCode !== null) throw new Error(`API encerrou antes de iniciar: ${serverOutput}`);
		try {
			const response = await fetch(`${apiUrl}/payment-config`);
			if (response.ok) return;
		} catch {
			await new Promise(resolve => setTimeout(resolve, 100));
		}
	}
	throw new Error(`API não ficou pronta: ${serverOutput}`);
}

test("payment routes expose capabilities, create checkout, and simulate a paid event", async t => {
	databaseDirectory = fs.mkdtempSync(path.join(os.tmpdir(), "fluxopark-payment-routes-"));
	const databasePath = path.join(databaseDirectory, "db.json");
	const port = await findOpenPort();
	const now = Date.now();
	fs.writeFileSync(databasePath, JSON.stringify({
		parkings:[{
			id:"parking-1", name:"Estacionamento Teste", pixKeyType:"cnpj", pixKey:"04252011000110", rateTierLimits:{first:1, second:4},
			hourlyRates:{Descoberta:{upTo1Hour:10, upTo4Hours:8, over4Hours:6}}
		}],
		spots:[{id:"spot-1", parkingId:"parking-1", label:"A01", type:"Descoberta", features:["Descoberta"]}],
		reservations:[], payments:[], paymentEvents:[],
		administrators:[], users:[], parkingAccounts:[], paymentMethods:[],
		partnerRequests:[], reports:[], reviews:[]
	}));
	apiUrl = `http://127.0.0.1:${port}`;
	apiProcess = spawn(process.execPath, [path.join(root, "server.js")], {
		cwd:root,
		env:{
			...process.env,
			PORT:String(port),
			NODE_ENV:"test",
			PAYMENT_SIMULATOR_ENABLED:"true",
			FLUXOPARK_DB_FILE:databasePath
		},
		stdio:["ignore", "pipe", "pipe"]
	});
	apiProcess.stdout.on("data", chunk => { serverOutput += chunk.toString(); });
	apiProcess.stderr.on("data", chunk => { serverOutput += chunk.toString(); });
	t.after(async () => {
		if (apiProcess && apiProcess.exitCode === null) {
			apiProcess.kill("SIGTERM");
			await new Promise(resolve => apiProcess.once("close", resolve));
		}
		fs.rmSync(databaseDirectory, {recursive:true, force:true});
	});
	await waitForApi();

	const capabilities = await fetch(`${apiUrl}/payment-config`).then(response => response.json());
	assert.deepEqual(capabilities, {providerConfigured:false, simulatorEnabled:true});
	const directReservationResponse = await fetch(`${apiUrl}/reservations`, {
		method:"POST",
		headers:{"Content-Type":"application/json"},
		body:JSON.stringify({code:"FP-BYPASS"})
	});
	assert.equal(directReservationResponse.status, 405);
	const directPaymentResponse = await fetch(`${apiUrl}/payments`, {
		method:"POST",
		headers:{"Content-Type":"application/json"},
		body:JSON.stringify({status:"paid"})
	});
	assert.equal(directPaymentResponse.status, 405);
	const startAt = new Date(now + 60 * 60 * 1000).toISOString();
	const endAt = new Date(now + 150 * 60 * 1000).toISOString();
	const checkoutResponse = await fetch(`${apiUrl}/checkout-sessions`, {
		method:"POST",
		headers:{"Content-Type":"application/json"},
		body:JSON.stringify({
			idempotencyKey:"FP-ROUTE001",
			paymentMethod:"pix",
			reservation:{code:"FP-ROUTE001", parkingId:"parking-1", spotId:"spot-1", startAt, endAt}
		})
	});
	assert.equal(checkoutResponse.status, 201);
	const checkout = await checkoutResponse.json();
	assert.equal(checkout.payment.amount, 12);
	assert.equal(checkout.reservation.status, "awaiting_payment");

	const conflictResponse = await fetch(`${apiUrl}/checkout-sessions`, {
		method:"POST",
		headers:{"Content-Type":"application/json"},
		body:JSON.stringify({
			idempotencyKey:"FP-ROUTE002",
			paymentMethod:"pix",
			reservation:{code:"FP-ROUTE002", parkingId:"parking-1", spotId:"spot-1", startAt, endAt}
		})
	});
	assert.equal(conflictResponse.status, 409);

	const simulateResponse = await fetch(`${apiUrl}/payments/${encodeURIComponent(checkout.payment.id)}/simulate`, {
		method:"POST",
		headers:{"Content-Type":"application/json"},
		body:JSON.stringify({status:"paid"})
	});
	assert.equal(simulateResponse.status, 200);
	const paidPayment = await simulateResponse.json();
	assert.equal(paidPayment.status, "paid");
	const savedReservation = await fetch(`${apiUrl}/reservations/${encodeURIComponent(checkout.reservation.id)}`).then(response => response.json());
	assert.equal(savedReservation.status, "confirmed");
	assert.equal(savedReservation.paymentStatus, "simulated_paid");
});
