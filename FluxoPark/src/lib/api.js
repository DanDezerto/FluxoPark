export const apiBaseUrl = window.location.origin === "null"
	? "http://localhost:3000"
	: window.location.origin;

export async function readCollection(path) {
	const response = await fetch(`${apiBaseUrl}/${path}`);
	if (!response.ok) throw new Error(`Falha ao consultar ${path} (${response.status}).`);
	return response.json();
}

async function postJson(path, body) {
	const response = await fetch(`${apiBaseUrl}/${path}`, {
		method:"POST",
		headers:{"Content-Type":"application/json"},
		body:JSON.stringify(body)
	});
	const result = await response.json().catch(() => ({}));
	if (!response.ok) throw new Error(result.error || `A API recusou a solicitação (${response.status}).`);
	return result;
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
