import {demoRequest} from "./demoAccounts.js";

export const apiBaseUrl = window.location.origin === "null"
	? "http://localhost:3000"
	: window.location.origin;

export async function readCollection(path) {
	return demoRequest(path);
}

export async function createReservation(reservation) {
	return demoRequest("reservations", {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(reservation)
	});
}

async function postJson(path, body) {
	return demoRequest(path, {
		method: "POST",
		headers: {"Content-Type": "application/json"},
		body: JSON.stringify(body)
	});
}

export async function createCheckoutSession(checkout) {
	return postJson("checkout-sessions", checkout);
}

export async function simulatePayment(paymentId, status = "paid") {
	return postJson(`payments/${encodeURIComponent(paymentId)}/simulate`, {status});
}

export async function cancelPayment(paymentId) {
	return postJson(`payments/${encodeURIComponent(paymentId)}/cancel`, {});
}
