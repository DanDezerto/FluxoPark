const crypto = require("node:crypto");

const PAYMENT_EXPIRY_MS = 15 * 60 * 1000;

function persistState(db, state) {
	db.setState(state);
	db.write();
}

function normalizeFeatures(spot) {
	const legacyFeatures = {Comum:"Descoberta", Acessível:"Especial"};
	const features = Array.isArray(spot.features) && spot.features.length
		? spot.features
		: [spot.type || "Descoberta"];
	return [...new Set(features.map(feature => legacyFeatures[feature] || feature))];
}

function getHourlyRate(parking, features, durationHours) {
	const first = Number(parking.rateTierLimits?.first) || 1;
	const second = Number(parking.rateTierLimits?.second) || 4;
	const tier = durationHours <= first ? "upTo1Hour" : durationHours <= second ? "upTo4Hours" : "over4Hours";
	const rates = features.map(feature => {
		const legacyFeature = feature === "Descoberta" ? "Comum" : feature === "Especial" ? "Acessível" : feature;
		const rate = parking.hourlyRates?.[feature] ?? parking.hourlyRates?.[legacyFeature];
		const value = typeof rate === "object" && rate !== null ? Number(rate[tier]) : Number(rate);
		return Number.isFinite(value) && value > 0 ? value : 0;
	});
	return Math.max(0, ...rates);
}

function reservationBlocksSlot(reservation, startAt, endAt, now) {
	const active = ["confirmed", "active"].includes(reservation.status);
	const pending = reservation.status === "awaiting_payment" &&
		reservation.paymentStatus === "pending" &&
		Date.parse(reservation.paymentExpiresAt) > now;
	return (active || pending) &&
		Date.parse(reservation.startAt) < endAt &&
		Date.parse(reservation.endAt) > startAt;
}

function createCheckoutSession(db, input, {now = Date.now(), expiresInMs = PAYMENT_EXPIRY_MS} = {}) {
	const state = db.getState();
	state.reservations ||= [];
	state.payments ||= [];
	state.paymentEvents ||= [];
	const idempotencyKey = String(input?.idempotencyKey || "").trim();
	if (!idempotencyKey || idempotencyKey.length > 64) throw new Error("Informe uma chave de idempotência válida.");
	const existingPayment = state.payments.find(payment => payment.idempotencyKey === idempotencyKey);
	if (existingPayment) {
		const existingReservation = state.reservations.find(item => item.id === existingPayment.reservationId);
		if (!existingReservation) throw new Error("O pagamento existente não possui uma reserva vinculada.");
		return {reservation:existingReservation, payment:existingPayment};
	}

	const details = input.reservation || {};
	const parking = state.parkings?.find(item => item.id === details.parkingId);
	const spot = state.spots?.find(item => item.id === details.spotId && item.parkingId === details.parkingId);
	if (!parking || !spot) throw new Error("Estacionamento ou vaga não encontrados.");
	if (!["pix", "card"].includes(input.paymentMethod)) throw new Error("Forma de pagamento inválida.");
	if (input.paymentMethod === "pix" && (!parking.pixKeyType || !parking.pixKey)) {
		throw new Error("O estacionamento ainda não cadastrou uma chave Pix.");
	}
	const startAt = Date.parse(details.startAt);
	const endAt = Date.parse(details.endAt);
	if (!Number.isFinite(startAt) || !Number.isFinite(endAt) || startAt <= now || endAt <= startAt || endAt - startAt > 24 * 60 * 60 * 1000) {
		throw new Error("O período da reserva é inválido ou já começou.");
	}
	if (state.reservations.some(item => item.spotId === spot.id && reservationBlocksSlot(item, startAt, endAt, now))) {
		const conflict = new Error("Esta vaga acabou de ser reservada para o período escolhido.");
		conflict.statusCode = 409;
		throw conflict;
	}
	const durationHours = (endAt - startAt) / (60 * 60 * 1000);
	const features = normalizeFeatures(spot);
	const hourlyRate = getHourlyRate(parking, features, durationHours);
	const totalAmount = Math.round(hourlyRate * durationHours * 100) / 100;
	if (!Number.isFinite(totalAmount) || totalAmount <= 0) throw new Error("Não foi possível calcular um valor válido para a reserva.");

	const code = String(details.code || "").trim();
	if (!code || code.length > 64 || state.reservations.some(item => item.code === code)) {
		throw new Error("O código da reserva é inválido ou já foi utilizado.");
	}
	const paymentExpiresAt = new Date(now + expiresInMs).toISOString();
	const paymentId = `pay-${crypto.randomUUID()}`;
	const reservation = {
		id:`reservation-${crypto.randomUUID()}`,
		code,
		parkingId:parking.id,
		parkingName:parking.name,
		spotId:spot.id,
		spotLabel:spot.label,
		driverName:String(details.driverName || "").trim().slice(0, 100),
		driverEmail:String(details.driverEmail || "").trim().slice(0, 160),
		driverPhone:String(details.driverPhone || "").trim().slice(0, 20),
		driverId:String(details.driverId || "").slice(0, 100),
		vehicleId:String(details.vehicleId || "").slice(0, 100),
		vehiclePlate:String(details.vehiclePlate || "").trim().slice(0, 12),
		vehicleModel:String(details.vehicleModel || "").trim().slice(0, 100),
		startAt:new Date(startAt).toISOString(),
		endAt:new Date(endAt).toISOString(),
		durationHours,
		spotType:features.join(", ") || "Qualquer",
		spotFeatures:features,
		paymentMethod:input.paymentMethod === "pix" ? "Pix" : "Cartão",
		paymentMethodId:input.paymentMethodId ? String(input.paymentMethodId).slice(0, 100) : null,
		hourlyRate,
		totalAmount,
		paymentId,
		paymentStatus:"pending",
		paymentExpiresAt,
		status:"awaiting_payment",
		createdAt:new Date(now).toISOString()
	};
	const payment = {
		id:paymentId,
		reservationId:reservation.id,
		reservationCode:reservation.code,
		idempotencyKey,
		method:input.paymentMethod,
		amount:totalAmount,
		currency:"BRL",
		status:"pending",
		provider:null,
		providerPaymentId:null,
		checkoutUrl:null,
		pixQrCodeDataUrl:null,
		pixCopyPaste:null,
		expiresAt:paymentExpiresAt,
		createdAt:new Date(now).toISOString(),
		updatedAt:new Date(now).toISOString()
	};
	state.reservations.push(reservation);
	state.payments.push(payment);
	persistState(db, state);
	return {reservation, payment};
}

function applyPaymentEvent(db, {paymentId, eventId, status, source = "provider", provider = null}, {now = Date.now()} = {}) {
	const state = db.getState();
	state.reservations ||= [];
	state.payments ||= [];
	state.paymentEvents ||= [];
	if (!eventId || typeof eventId !== "string") throw new Error("O evento de pagamento precisa de um identificador.");
	if (!["paid", "failed", "expired", "cancelled"].includes(status)) throw new Error("Estado de pagamento não suportado.");
	const previousEvent = state.paymentEvents.find(event => event.id === eventId);
	if (previousEvent) {
		return state.payments.find(payment => payment.id === previousEvent.paymentId) || null;
	}
	const payment = state.payments.find(item => item.id === paymentId);
	if (!payment) {
		const missingPayment = new Error("Pagamento não encontrado.");
		missingPayment.statusCode = 404;
		throw missingPayment;
	}
	if (payment.status !== "pending") return payment;

	const finalStatus = status === "paid" && Date.parse(payment.expiresAt) <= now ? "expired" : status;
	const reservation = state.reservations.find(item => item.id === payment.reservationId);
	if (!reservation) throw new Error("A reserva vinculada ao pagamento não foi encontrada.");
	payment.status = finalStatus;
	payment.source = source;
	payment.provider = provider;
	payment.updatedAt = new Date(now).toISOString();
	if (finalStatus === "paid") {
		payment.paidAt = new Date(now).toISOString();
		reservation.status = "confirmed";
		reservation.paymentStatus = source === "simulator" ? "simulated_paid" : "paid";
		reservation.paymentConfirmedAt = payment.paidAt;
	} else {
		reservation.status = finalStatus === "expired" ? "payment_expired" : finalStatus === "cancelled" ? "cancelled" : "payment_failed";
		reservation.paymentStatus = finalStatus;
	}
	state.paymentEvents.push({
		id:eventId,
		paymentId:payment.id,
		status:finalStatus,
		source,
		createdAt:new Date(now).toISOString()
	});
	persistState(db, state);
	return payment;
}

function expirePendingPayments(db, {now = Date.now()} = {}) {
	const state = db.getState();
	state.reservations ||= [];
	state.payments ||= [];
	state.paymentEvents ||= [];
	const duePayments = state.payments.filter(payment => payment.status === "pending" && Date.parse(payment.expiresAt) <= now);
	for (const payment of duePayments) {
		const eventId = `expiry-${payment.id}`;
		if (state.paymentEvents.some(event => event.id === eventId)) continue;
		const reservation = state.reservations.find(item => item.id === payment.reservationId);
		payment.status = "expired";
		payment.source = "expiry";
		payment.updatedAt = new Date(now).toISOString();
		if (reservation) {
			reservation.status = "payment_expired";
			reservation.paymentStatus = "expired";
		}
		state.paymentEvents.push({id:eventId, paymentId:payment.id, status:"expired", source:"expiry", createdAt:new Date(now).toISOString()});
	}
	if (duePayments.length) persistState(db, state);
	return duePayments.length;
}

module.exports = {
	PAYMENT_EXPIRY_MS,
	applyPaymentEvent,
	createCheckoutSession,
	expirePendingPayments
};
