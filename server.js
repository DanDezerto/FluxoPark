const crypto = require("node:crypto");
const jsonServer = require("json-server");
const {applyPaymentEvent, createCheckoutSession, expirePendingPayments} = require("./FluxoPark/server/paymentLifecycle.cjs");

const server = jsonServer.create();
const router = jsonServer.router(process.env.FLUXOPARK_DB_FILE || "db.json");
const port = process.env.PORT === undefined ? 3000 : Number(process.env.PORT);
const administratorRegistrationCode = process.env.ADMIN_REGISTRATION_CODE || "administrador123";
const paymentSimulatorEnabled = process.env.NODE_ENV !== "production" &&
	!process.argv.includes("--static") &&
	process.env.PAYMENT_SIMULATOR_ENABLED === "true";
const providerConfigured = false;

server.use(jsonServer.defaults(process.argv.includes("--static") ? {static: "dist"} : {}));
server.use(jsonServer.bodyParser);
server.use((request, response, next) => {
	try {
		expirePendingPayments(router.db);
		next();
	} catch (error) {
		console.error("Não foi possível expirar cobranças Pix pendentes.", error);
		response.status(500).json({error:"Não foi possível atualizar o estado das cobranças pendentes."});
	}
});

server.get("/payment-config", (request, response) => {
	response.json({providerConfigured, simulatorEnabled:paymentSimulatorEnabled});
});

server.post("/reservations", (request, response) => {
	response.status(405).json({error:"Reservas com pagamento devem ser criadas pelo endpoint de checkout."});
});

server.post("/payments", (request, response) => {
	response.status(405).json({error:"Pagamentos devem ser criados pelo endpoint de checkout."});
});

for (const method of ["put", "patch", "delete"]) {
	server[method]("/payments/:id", (request, response) => {
		response.status(405).json({error:"O estado de um pagamento só pode mudar por um evento de pagamento validado."});
	});
}

server.post("/checkout-sessions", (request, response) => {
	if (!providerConfigured && !paymentSimulatorEnabled) {
		return response.status(503).json({error:"A integração de pagamentos ainda não está configurada."});
	}
	try {
		const checkout = createCheckoutSession(router.db, request.body || {});
		return response.status(201).json(checkout);
	} catch (error) {
		return response.status(error.statusCode || 400).json({error:error.message || "Não foi possível iniciar o pagamento."});
	}
});

server.post("/payments/:id/simulate", (request, response) => {
	if (!paymentSimulatorEnabled) {
		return response.status(404).json({error:"A simulação de pagamentos está desativada."});
	}
	try {
		const status = ["paid", "failed", "expired"].includes(request.body?.status) ? request.body.status : "paid";
		const payment = applyPaymentEvent(router.db, {
			paymentId:request.params.id,
			eventId:`sim-${request.params.id}-${status}`,
			status,
			source:"simulator"
		});
		return response.json(payment);
	} catch (error) {
		return response.status(error.statusCode || 400).json({error:error.message || "Não foi possível simular o pagamento."});
	}
});

server.post("/payments/:id/cancel", (request, response) => {
	if (!paymentSimulatorEnabled) {
		return response.status(404).json({error:"O cancelamento demonstrativo está desativado."});
	}
	try {
		const payment = applyPaymentEvent(router.db, {
			paymentId:request.params.id,
			eventId:`cancel-${request.params.id}`,
			status:"cancelled",
			source:"simulator"
		});
		return response.json(payment);
	} catch (error) {
		return response.status(error.statusCode || 400).json({error:error.message || "Não foi possível cancelar o pagamento."});
	}
});

server.post("/admin/register", (request, response) => {
	const {account, registrationCode} = request.body || {};
	const suppliedCode = Buffer.from(typeof registrationCode === "string" ? registrationCode : "");
	const expectedCode = Buffer.from(administratorRegistrationCode);
	const validCode = suppliedCode.length === expectedCode.length && crypto.timingSafeEqual(suppliedCode, expectedCode);
	if (!validCode) {
		return response.status(403).json({error: "Código de administrador inválido."});
	}
	if (!account || typeof account.id !== "string" || typeof account.name !== "string" ||
		typeof account.email !== "string" || typeof account.cpf !== "string" ||
		typeof account.passwordDigest !== "string") {
		return response.status(400).json({error: "Dados de administrador incompletos."});
	}
	const administrators = router.db.get("administrators");
	if (administrators.value().some(item => item.email.toLowerCase() === account.email.toLowerCase() || item.cpf === account.cpf)) {
		return response.status(409).json({error: "Já existe um administrador com este e-mail ou CPF."});
	}
	administrators.push(account).write();
	return response.status(201).json({...account, passwordDigest: undefined});
});

server.use(router);
const httpServer = server.listen(port, () => {
	console.log(`FluxoPark API disponível em http://localhost:${httpServer.address().port}`);
	console.log(`Simulador de pagamentos ${paymentSimulatorEnabled ? "habilitado somente para desenvolvimento" : "desabilitado"}.`);
});
