const test = require("node:test");
const assert = require("node:assert/strict");
const {applyPaymentEvent, createCheckoutSession, expirePendingPayments} = require("../paymentLifecycle.cjs");

const now = Date.parse("2026-12-01T12:00:00.000Z");

function createDatabase() {
	const state = {
		parkings:[{
			id:"parking-1",
			name:"Estacionamento Teste",
			pixKeyType:"cnpj",
			pixKey:"04252011000110",
			rateTierLimits:{first:1, second:4},
			hourlyRates:{Descoberta:{upTo1Hour:10, upTo4Hours:8, over4Hours:6}}
		}],
		spots:[{id:"spot-1", parkingId:"parking-1", label:"A01", type:"Descoberta", features:["Descoberta"]}],
		reservations:[],
		payments:[],
		paymentEvents:[]
	};
	return {
		getState:() => state,
		setState:nextState => Object.assign(state, nextState),
		write:() => undefined
	};
}

function createCheckoutInput(code = "FP-TEST0001") {
	return {
		idempotencyKey:code,
		paymentMethod:"pix",
		reservation:{
			code,
			parkingId:"parking-1",
			spotId:"spot-1",
			driverName:"Motorista Teste",
			startAt:new Date(now + 60 * 60 * 1000).toISOString(),
			endAt:new Date(now + 150 * 60 * 1000).toISOString()
		}
	};
}

test("checkout creates a pending payment and calculates its amount from stored parking rates", () => {
	const db = createDatabase();
	const checkout = createCheckoutSession(db, createCheckoutInput(), {now});

	assert.equal(checkout.payment.status, "pending");
	assert.equal(checkout.payment.method, "pix");
	assert.equal(checkout.payment.amount, 12);
	assert.equal(checkout.reservation.status, "awaiting_payment");
	assert.equal(checkout.reservation.paymentStatus, "pending");
	assert.equal(db.getState().reservations.length, 1);
});

test("checkout idempotency prevents duplicate reservations and pending payments block the slot", () => {
	const db = createDatabase();
	const first = createCheckoutSession(db, createCheckoutInput(), {now});
	const retry = createCheckoutSession(db, createCheckoutInput(), {now});

	assert.equal(retry.payment.id, first.payment.id);
	assert.equal(db.getState().payments.length, 1);
	assert.throws(
		() => createCheckoutSession(db, createCheckoutInput("FP-TEST0002"), {now}),
		error => error.statusCode === 409
	);
});

test("payment events are idempotent and a paid event confirms its reservation", () => {
	const db = createDatabase();
	const checkout = createCheckoutSession(db, createCheckoutInput(), {now});
	const event = {paymentId:checkout.payment.id, eventId:"provider-event-1", status:"paid", source:"simulator"};

	applyPaymentEvent(db, event, {now:now + 1000});
	applyPaymentEvent(db, event, {now:now + 2000});

	assert.equal(db.getState().payments.length, 1);
	assert.equal(db.getState().paymentEvents.length, 1);
	assert.equal(db.getState().reservations[0].status, "confirmed");
	assert.equal(db.getState().reservations[0].paymentStatus, "simulated_paid");
});

test("expired payments release their reservation and prevent late approval", () => {
	const db = createDatabase();
	const checkout = createCheckoutSession(db, createCheckoutInput(), {now});
	const afterExpiry = Date.parse(checkout.payment.expiresAt) + 1;

	assert.equal(expirePendingPayments(db, {now:afterExpiry}), 1);
	assert.equal(db.getState().payments[0].status, "expired");
	assert.equal(db.getState().reservations[0].status, "payment_expired");
	assert.equal(applyPaymentEvent(db, {
		paymentId:checkout.payment.id,
		eventId:"late-provider-event",
		status:"paid"
	}, {now:afterExpiry}).status, "expired");
});
