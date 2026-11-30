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
