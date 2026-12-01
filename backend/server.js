const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const express = require("express");
const {hashPassword, isLegacyPasswordDigest, verifyPassword} = require("./passwords");
require("dotenv").config({path:path.join(__dirname, ".env")});
const {signToken} = require("./token");
const {authenticateApi, passport} = require("./passport");
const {applyPaymentEvent, createCheckoutSession, expirePendingPayments} = require("./paymentLifecycle.cjs");

const app = express();
const apiRouter = express.Router();
const port = Number(process.env.PORT) || 3000;
const databaseFile = process.env.DB_FILE
	? path.resolve(process.env.DB_FILE)
	: path.join(__dirname, "db.json");
const administratorRegistrationCode = process.env.ADMIN_REGISTRATION_CODE || "administrador123";
const paymentSimulatorEnabled = Boolean(process.env.DB_FILE) &&
	process.env.NODE_ENV !== "production" &&
	!process.argv.includes("--static") &&
	process.env.PAYMENT_SIMULATOR_ENABLED === "true";
let reservationCompletionTimer;

app.use(express.json());
apiRouter.use(passport.initialize());
apiRouter.use(authenticateApi);
apiRouter.get("/payment-config", (request, response) => {
	response.json({providerConfigured:false, simulatorEnabled:paymentSimulatorEnabled});
});

if (process.argv.includes("--static")) {
	app.use(express.static(path.join(__dirname, "..", "frontend", "dist")));
}

let prisma;
if (!process.env.DB_FILE) {
	if (!process.env.DATABASE_URL) {
		throw new Error("DATABASE_URL não foi definida. Copie backend/.env.example para backend/.env ou defina a variável de ambiente.");
	}
	const {PrismaClient} = require("@prisma/client");
	prisma = new PrismaClient();
	app.locals.prisma = prisma;
	require("./prismaRoutes")(apiRouter, prisma);
} else {
function readDatabase() {
	return JSON.parse(fs.readFileSync(databaseFile, "utf8"));
}

function writeDatabase(database) {
	fs.writeFileSync(databaseFile, `${JSON.stringify(database, null, 2)}\n`, "utf8");
}

let paymentDatabaseState;
const paymentDatabase = {
	getState() {
		paymentDatabaseState = readDatabase();
		return paymentDatabaseState;
	},
	setState(state) {
		paymentDatabaseState = state;
	},
	write() {
		if (!paymentDatabaseState) throw new Error("O estado do banco demonstrativo não foi carregado.");
		writeDatabase(paymentDatabaseState);
	}
};

apiRouter.use((request, response, next) => {
	try {
		expirePendingPayments(paymentDatabase);
		next();
	} catch (error) {
		console.error("Não foi possível expirar cobranças pendentes.", error);
		response.status(500).json({error:"Não foi possível atualizar o estado das cobranças pendentes."});
	}
});

function generateId(collection) {
	return `${collection}-${crypto.randomUUID()}`;
}

function publicRecord(item) {
	const {password, passwordDigest, passwordDigestVersion, ...publicItem} = item;
	return publicItem;
}

function belongsToUser(collection, item, user, database) {
	if (user.role === "admin") return true;
	if (user.role === "driver") {
		if (collection === "users") return item.id === user.id;
		if (collection === "reservations" || collection === "reports") return [user.id,user.accountId].includes(item.driverId);
		if (collection === "paymentMethods") return [user.id,user.accountId].includes(item.userId);
		if (collection === "payments") {
			const reservation = (database.reservations || []).find(entry => entry.id === item.reservationId);
			return Boolean(reservation && [user.id,user.accountId].includes(reservation.driverId));
		}
		return true;
	}
	if (collection === "parkingAccounts") return [user.id,user.accountId].includes(item.id);
	if (collection === "parkings") return user.parkingIds.includes(item.id);
	if (collection === "spots") return user.parkingIds.includes(item.parkingId);
	return true;
}

function matchesFilter(item, query) {
	return Object.entries(query).every(([key, value]) => {
		if (key.startsWith("_") || key === "q") return true;
		if (typeof item[key] === "boolean") return String(item[key]) === String(value);
		if (typeof item[key] === "number") return String(item[key]) === String(value);
		return item[key] != null && String(item[key]).toLowerCase() === String(value).toLowerCase();
	});
}

apiRouter.post("/admin/register", async (request, response) => {
	const {account, registrationCode} = request.body || {};
	const suppliedCode = Buffer.from(typeof registrationCode === "string" ? registrationCode : "");
	const expectedCode = Buffer.from(administratorRegistrationCode);
	const validCode = suppliedCode.length === expectedCode.length && crypto.timingSafeEqual(suppliedCode, expectedCode);
	if (!validCode) {
		return response.status(403).json({error: "Código de administrador inválido."});
	}
	if (!account || typeof account.id !== "string" || typeof account.name !== "string" ||
		typeof account.email !== "string" || typeof account.cpf !== "string" ||
		typeof account.password !== "string") {
		return response.status(400).json({error: "Dados de administrador incompletos."});
	}
	const database = readDatabase();
	if (!Array.isArray(database.administrators)) database.administrators = [];
	if (database.administrators.some(item => item.email.toLowerCase() === account.email.toLowerCase() || item.cpf === account.cpf)) {
		return response.status(409).json({error: "Já existe um administrador com este e-mail ou CPF."});
	}
	const storedAccount = {...account, passwordDigest:await hashPassword(account.password), passwordDigestVersion:"bcrypt-sha256"};
	delete storedAccount.password;
	database.administrators.push(storedAccount);
	writeDatabase(database);
	return response.status(201).json(publicRecord(storedAccount));
});

apiRouter.post("/auth/login", async (request, response) => {
	const {collection, email, password} = request.body || {};
	if (!["users", "administrators", "parkingAccounts"].includes(collection) ||
		typeof email !== "string" || typeof password !== "string") {
		return response.status(400).json({error:"Informe o tipo de conta, e-mail e senha."});
	}
	const database = readDatabase();
	const account = (database[collection] || []).find(item => item.email?.toLowerCase() === email.trim().toLowerCase());
	if (!account || !await verifyPassword(password, account.passwordDigest, account.passwordDigestVersion)) {
		return response.status(401).json({error:"E-mail ou senha incorretos."});
	}
	if (isLegacyPasswordDigest(account.passwordDigest)) {
		account.passwordDigest = await hashPassword(password);
		account.passwordDigestVersion = "bcrypt-sha256";
		writeDatabase(database);
	}
	return response.json({account:publicRecord(account),token:signToken(account,roleForCollection(collection))});
});

apiRouter.post("/checkout-sessions", (request, response) => {
	if (!paymentSimulatorEnabled) {
		return response.status(503).json({error:"A integração de pagamentos ainda não está configurada."});
	}
	if (request.user?.role !== "driver") {
		return response.status(403).json({error:"Somente motoristas podem iniciar um pagamento."});
	}
	const input = request.body || {};
	const reservationDetails = input.reservation || {};
	if (input.paymentMethodId) {
		const paymentMethod = (readDatabase().paymentMethods || []).find(method =>
			method.id === input.paymentMethodId && [request.user.id,request.user.accountId].includes(method.userId)
		);
		if (!paymentMethod) return response.status(404).json({error:"Método de pagamento não encontrado."});
	}
	try {
		const checkout = createCheckoutSession(paymentDatabase, {
			...input,
			reservation:{...reservationDetails, driverId:request.user.id}
		});
		if (![request.user.id,request.user.accountId].includes(checkout.reservation.driverId)) {
			return response.status(409).json({error:"A chave de idempotência já foi utilizada."});
		}
		return response.status(201).json(checkout);
	} catch (error) {
		return response.status(error.statusCode || 400).json({error:error.message || "Não foi possível iniciar o pagamento."});
	}
});

apiRouter.post("/payments", (request, response) => {
	response.status(405).json({error:"Pagamentos devem ser criados pelo endpoint de checkout."});
});

apiRouter.post("/payments/:id/simulate", (request, response) => {
	if (!paymentSimulatorEnabled) {
		return response.status(404).json({error:"A simulação de pagamentos está desativada."});
	}
	const status = request.body?.status || "paid";
	if (!["paid","failed","expired"].includes(status)) {
		return response.status(400).json({error:"Estado de pagamento não suportado."});
	}
	try {
		const database = readDatabase();
		const existingPayment = (database.payments || []).find(item => item.id === request.params.id);
		if (!existingPayment || !belongsToUser("payments", existingPayment, request.user, database)) {
			return response.status(404).json({error:"Pagamento não encontrado."});
		}
		const payment = applyPaymentEvent(paymentDatabase, {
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

apiRouter.post("/payments/:id/cancel", (request, response) => {
	if (!paymentSimulatorEnabled) {
		return response.status(404).json({error:"O cancelamento demonstrativo está desativado."});
	}
	try {
		const database = readDatabase();
		const existingPayment = (database.payments || []).find(item => item.id === request.params.id);
		if (!existingPayment || !belongsToUser("payments", existingPayment, request.user, database)) {
			return response.status(404).json({error:"Pagamento não encontrado."});
		}
		const payment = applyPaymentEvent(paymentDatabase, {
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

function roleForCollection(collection) {
	return collection === "users" ? "driver" : collection === "administrators" ? "admin" : "parking";
}

apiRouter.get("/:collection", (request, response) => {
	const database = readDatabase();
	const items = database[request.params.collection];
	if (!Array.isArray(items)) return response.status(404).json({error: "Coleção não encontrada."});

	let result = items.filter(item => {
		if (request.user?.role === "parking" && ["parkings","spots"].includes(request.params.collection)) {
			const account = (database.parkingAccounts || []).find(entry => entry.id === request.user.id);
			const ownedIds = account?.parkingIds || [];
			if (request.params.collection === "parkings" && !ownedIds.includes(item.id)) return false;
			if (request.params.collection === "spots" && !ownedIds.includes(item.parkingId)) return false;
		}
		if (request.user?.role === "driver" && request.params.collection === "payments" &&
			!belongsToUser("payments", item, request.user, database)) return false;
		return matchesFilter(item, request.query);
	});
	if (typeof request.query.q === "string") {
		const term = request.query.q.toLowerCase();
		result = result.filter(item => Object.values(item).some(value =>
			typeof value === "string" && value.toLowerCase().includes(term)
		));
	}
	if (typeof request.query._sort === "string") {
		const order = request.query._order === "desc" ? -1 : 1;
		result = [...result].sort((left, right) => {
			const leftValue = left[request.query._sort];
			const rightValue = right[request.query._sort];
			return String(leftValue ?? "").localeCompare(String(rightValue ?? ""), "pt-BR", {numeric: true}) * order;
		});
	}
	const page = Number(request.query._page);
	const limit = Number(request.query._limit);
	if (Number.isInteger(page) && page > 0 && Number.isInteger(limit) && limit > 0) {
		result = result.slice((page - 1) * limit, page * limit);
	}
	response.json(result.map(publicRecord));
});

apiRouter.get("/:collection/:id", (request, response) => {
	const database = readDatabase();
	const items = database[request.params.collection];
	if (!Array.isArray(items)) return response.status(404).json({error: "Coleção não encontrada."});
	const item = items.find(entry => String(entry.id) === request.params.id);
	if (!item) return response.status(404).json({error: "Registro não encontrado."});
	if (!belongsToUser(request.params.collection,item,request.user,database)) return response.status(404).json({error:"Registro não encontrado."});
	response.json(publicRecord(item));
});

apiRouter.post("/:collection", async (request, response) => {
	const database = readDatabase();
	const collection = request.params.collection;
	if (collection === "payments") {
		return response.status(405).json({error:"Pagamentos devem ser criados pelo endpoint de checkout."});
	}
	if (collection === "reservations" && request.user?.role === "driver") {
		return response.status(405).json({error:"Reservas com pagamento devem ser criadas pelo endpoint de checkout."});
	}
	if (!Array.isArray(database[collection])) database[collection] = [];
	const item = {...request.body, id: request.body.id || generateId(collection)};
	if (collection === "users" && (database.users || []).some(account => account.email?.toLowerCase() === String(item.email || "").toLowerCase())) {
		return response.status(409).json({error:"Já existe uma conta com este e-mail."});
	}
	if (collection === "partnerRequests" && (database.partnerRequests || []).some(entry =>
		entry.status === "pending" && (entry.email?.toLowerCase() === String(item.email || "").toLowerCase() || entry.cnpj === item.cnpj)
	)) return response.status(409).json({error:"Já existe uma solicitação pendente com este e-mail ou CNPJ."});
	if (collection === "partnerRequests" && (database.parkingAccounts || []).some(entry =>
		entry.email?.toLowerCase() === String(item.email || "").toLowerCase() || entry.cnpj === item.cnpj
	)) return response.status(409).json({error:"Já existe uma conta parceira com este e-mail ou CNPJ."});
	if (request.user?.role === "driver" && ["reservations","reports"].includes(collection)) item.driverId = request.user.id;
	if (request.user?.role === "driver" && collection === "paymentMethods") item.userId = request.user.id;
	if (collection === "parkingAccounts" && item.partnerRequestId) {
		const partnerRequest = (database.partnerRequests || []).find(entry => entry.id === item.partnerRequestId);
		if (!partnerRequest) return response.status(404).json({error:"Solicitação de parceria não encontrada."});
		item.passwordDigest = partnerRequest.passwordDigest;
		item.passwordDigestVersion = partnerRequest.passwordDigestVersion;
		delete item.partnerRequestId;
	}
	if (["users", "parkingAccounts", "partnerRequests"].includes(collection) && typeof item.password === "string") {
		item.passwordDigest = await hashPassword(item.password);
		item.passwordDigestVersion = "bcrypt-sha256";
		delete item.password;
	}
	database[collection].push(item);
	writeDatabase(database);
	response.status(201).json(publicRecord(item));
});

apiRouter.put("/:collection/:id", (request, response) => {
	const database = readDatabase();
	if (request.params.collection === "payments") {
		return response.status(405).json({error:"O estado de um pagamento só pode mudar por um evento validado."});
	}
	const items = database[request.params.collection];
	if (!Array.isArray(items)) return response.status(404).json({error: "Coleção não encontrada."});
	const index = items.findIndex(entry => String(entry.id) === request.params.id);
	if (index === -1) return response.status(404).json({error: "Registro não encontrado."});
	if (!belongsToUser(request.params.collection,items[index],request.user,database)) return response.status(404).json({error:"Registro não encontrado."});
	const item = {...request.body, id: request.params.id};
	items[index] = item;
	writeDatabase(database);
	response.json(publicRecord(item));
});

apiRouter.patch("/:collection/:id", (request, response) => {
	const database = readDatabase();
	if (request.params.collection === "payments") {
		return response.status(405).json({error:"O estado de um pagamento só pode mudar por um evento validado."});
	}
	const items = database[request.params.collection];
	if (!Array.isArray(items)) return response.status(404).json({error: "Coleção não encontrada."});
	const index = items.findIndex(entry => String(entry.id) === request.params.id);
	if (index === -1) return response.status(404).json({error: "Registro não encontrado."});
	if (!belongsToUser(request.params.collection,items[index],request.user,database)) return response.status(404).json({error:"Registro não encontrado."});
	const item = {...items[index], ...request.body, id: request.params.id};
	items[index] = item;
	writeDatabase(database);
	response.json(publicRecord(item));
});

apiRouter.delete("/:collection/:id", (request, response) => {
	const database = readDatabase();
	if (request.params.collection === "payments") {
		return response.status(405).json({error:"Pagamentos não podem ser removidos diretamente."});
	}
	const items = database[request.params.collection];
	if (!Array.isArray(items)) return response.status(404).json({error: "Coleção não encontrada."});
	const index = items.findIndex(entry => String(entry.id) === request.params.id);
	if (index === -1) return response.status(404).json({error: "Registro não encontrado."});
	if (!belongsToUser(request.params.collection,items[index],request.user,database)) return response.status(404).json({error:"Registro não encontrado."});
	const [removed] = items.splice(index, 1);
	writeDatabase(database);
	response.json(publicRecord(removed));
});
}

app.use("/api", apiRouter);

app.use((request, response) => {
	response.status(404).json({error: "Rota não encontrada."});
});

app.use((error, request, response, next) => {
	if (error instanceof SyntaxError) {
		return response.status(400).json({error: "JSON inválido na requisição."});
	}
	if (Number.isInteger(error.statusCode)) {
		return response.status(error.statusCode).json({error:error.message});
	}
	if (error.code === "P2002") {
		return response.status(409).json({error:"Já existe um registro com esses dados únicos."});
	}
	if (error.code === "P2004" && String(error.message).includes("reviews_rating_range_check")) {
		return response.status(400).json({error:"A nota da avaliação deve ser um número inteiro entre 1 e 5."});
	}
	if (error.code === "P2025") {
		return response.status(404).json({error:"Registro não encontrado."});
	}
	if (String(error.message).includes("reservations_no_confirmed_overlap")) {
		return response.status(409).json({error:"A vaga já tem uma reserva confirmada neste intervalo."});
	}
	if (String(error.message).includes("reservations_valid_interval_check") ||
		String(error.message).includes("reviews_rating_range_check")) {
		return response.status(400).json({error:"Os dados enviados não atendem às regras de intervalo ou avaliação."});
	}
	if (error.code === "P2003" || error.code === "P2004" || error.code === "P2014" || error.code === "23P01") {
		return response.status(409).json({error:"A operação viola uma regra de integridade do banco de dados."});
	}
	console.error(error);
	response.status(500).json({error: "Erro interno do servidor."});
});

if (require.main === module) {
	const start = () => app.listen(port, () => {
		console.log(`FluxoPark API disponível em http://localhost:${port}`);
	});
	if (prisma) {
		prisma.$connect().then(() => {
			const {completeElapsedReservations} = require("./reservationJobs");
			completeElapsedReservations(prisma).then(completed => {
				if (completed) console.log(`${completed} reserva(s) concluída(s) automaticamente.`);
			}).catch(error => console.error("Falha na conclusão automática inicial das reservas.", error));
			reservationCompletionTimer = setInterval(() => {
				completeElapsedReservations(prisma).catch(error => console.error("Falha ao concluir reservas expiradas.", error));
			}, 60_000);
			reservationCompletionTimer.unref();
			start();
		}).catch(error => {
			console.error("Não foi possível conectar a API ao PostgreSQL.", error);
			process.exitCode = 1;
		});
	} else {
		start();
	}
}

module.exports = app;
