const test = require("node:test");
const assert = require("node:assert/strict");
const crypto = require("node:crypto");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const supertest = require("supertest");
const {signToken} = require("../token");

const tempDirectory = fs.mkdtempSync(path.join(os.tmpdir(), "fluxopark-api-"));
const databaseFile = path.join(tempDirectory, "db.json");
fs.writeFileSync(databaseFile, JSON.stringify({
	parkings: [{id: "park-test", name: "Estacionamento Teste", partner: true}],
	spots: [{id: "spot-test", parkingId: "park-test", code: "C01"}],
	reservations: [],
	administrators: []
}), "utf8");

process.env.DB_FILE = databaseFile;
process.env.JWT_SECRET = "test-jwt-secret-that-is-not-used-outside-tests";
const app = require("../server");
const rawRequest = supertest(app);
const adminToken = signToken({id:"admin-test"}, "admin");
const request = new Proxy(rawRequest, {
	get(target, property) {
		if (["get","post","put","patch","delete"].includes(property)) {
			return path => target[property](`/api${path}`).set("Authorization",`Bearer ${adminToken}`);
		}
		return Reflect.get(target,property);
	}
});

test("protege a API e restringe endpoints por perfil", async () => {
	const anonymous = await rawRequest.get("/api/parkings");
	assert.equal(anonymous.status,401);
	const driverToken = signToken({id:"driver-test"},"driver");
	const forbidden = await rawRequest.get("/api/administrators").set("Authorization",`Bearer ${driverToken}`);
	assert.equal(forbidden.status,403);
	const malformed = await rawRequest.get("/api/parkings").set("Authorization","Bearer invalid");
	assert.equal(malformed.status,401);
});

test("lista uma coleção existente", async () => {
	const response = await request.get("/parkings");
	assert.equal(response.status, 200);
	assert.equal(response.body.length, 1);
	assert.equal(response.body[0].name, "Estacionamento Teste");
});

test("filtra e busca registros", async () => {
	const filtered = await request.get("/parkings?partner=true");
	assert.equal(filtered.status, 200);
	assert.equal(filtered.body.length, 1);

	const searched = await request.get("/parkings?q=teste");
	assert.equal(searched.status, 200);
	assert.equal(searched.body.length, 1);
});

test("retorna 404 para registro inexistente", async () => {
	const response = await request.get("/parkings/park-inexistente");
	assert.equal(response.status, 404);
	assert.equal(response.body.error, "Registro não encontrado.");
});

test("cria, altera, consulta e remove uma reserva", async () => {
	const created = await request.post("/reservations").send({
		parkingId: "park-test",
		spotId: "spot-test",
		status: "active"
	});
	assert.equal(created.status, 201);
	assert.ok(created.body.id);

	const patched = await request.patch(`/reservations/${created.body.id}`).send({status: "cancelled"});
	assert.equal(patched.status, 200);
	assert.equal(patched.body.status, "cancelled");

	const listed = await request.get("/reservations");
	assert.equal(listed.status, 200);
	assert.equal(listed.body.length, 1);

	const removed = await request.delete(`/reservations/${created.body.id}`);
	assert.equal(removed.status, 200);

	const missing = await request.get(`/reservations/${created.body.id}`);
	assert.equal(missing.status, 404);
});

test("valida duplicidade e código no cadastro administrativo", async () => {
	const invalidCode = await request.post("/admin/register").send({
		account: {
			id: "admin-test",
			name: "Administrador",
			email: "admin@teste.test",
			cpf: "00000000000",
			password: "senha-de-teste"
		},
		registrationCode: "codigo-incorreto"
	});
	assert.equal(invalidCode.status, 403);

	const created = await request.post("/admin/register").send({
		account: {
			id: "admin-test",
			name: "Administrador",
			email: "admin@teste.test",
			cpf: "00000000000",
			password: "senha-de-teste"
		},
		registrationCode: "administrador123"
	});
	assert.equal(created.status, 201);
	assert.equal(created.body.passwordDigest, undefined);
	assert.equal(created.body.password, undefined);
	const authenticated = await request.post("/auth/login").send({
		collection:"administrators",email:"admin@teste.test",password:"senha-de-teste"
	});
	assert.equal(authenticated.status,200);
	assert.equal(authenticated.body.passwordDigest,undefined);
	assert.ok(authenticated.body.token);
	assert.equal(authenticated.body.account.email,"admin@teste.test");

	const duplicate = await request.post("/admin/register").send({
		account: {
			id: "admin-2",
			name: "Administrador 2",
			email: "admin@teste.test",
			cpf: "11111111111",
			password: "senha-de-teste"
		},
		registrationCode: "administrador123"
	});
	assert.equal(duplicate.status, 409);
});

test("registra e autentica conta sem expor o hash", async () => {
	const created = await request.post("/users").send({
		id:"user-password-test",
		name:"Motorista Teste",
		email:"motorista@teste.test",
		password:"senha-de-teste"
	});
	assert.equal(created.status,201);
	assert.equal(created.body.passwordDigest,undefined);

	const stored = JSON.parse(fs.readFileSync(databaseFile,"utf8")).users[0];
	assert.match(stored.passwordDigest,/^\$2[ab]\$10\$[./A-Za-z0-9]{53}$/);
	assert.equal(stored.passwordDigest.length,60);
	assert.equal(stored.passwordDigestVersion,"bcrypt-sha256");

	const listed = await request.get("/users");
	assert.equal(listed.body[0].passwordDigest,undefined);

	const authenticated = await request.post("/auth/login").send({
		collection:"users",email:"motorista@teste.test",password:"senha-de-teste"
	});
	assert.equal(authenticated.status,200);
	assert.equal(authenticated.body.passwordDigest,undefined);
	assert.ok(authenticated.body.token);
	const protectedRead = await rawRequest.get("/api/users/user-password-test")
		.set("Authorization",`Bearer ${authenticated.body.token}`);
	assert.equal(protectedRead.status,200);

	const rejected = await request.post("/auth/login").send({
		collection:"users",email:"motorista@teste.test",password:"senha-incorreta"
	});
	assert.equal(rejected.status,401);
});

test("migra hash legado após login e nunca expõe hashes de parceiro", async () => {
	const oldDigest = crypto.createHash("sha256").update("senha-legada").digest("hex");
	const database = JSON.parse(fs.readFileSync(databaseFile,"utf8"));
	database.users.push({id:"user-legacy",name:"Legado",email:"legado@teste.test",passwordDigest:oldDigest});
	fs.writeFileSync(databaseFile,JSON.stringify(database),"utf8");

	const authenticated = await request.post("/auth/login").send({
		collection:"users",email:"legado@teste.test",password:"senha-legada"
	});
	assert.equal(authenticated.status,200);
	const migrated = JSON.parse(fs.readFileSync(databaseFile,"utf8")).users.find(item => item.id === "user-legacy");
	assert.match(migrated.passwordDigest,/^\$2[ab]\$10\$[./A-Za-z0-9]{53}$/);
	assert.equal(migrated.passwordDigestVersion,"bcrypt-sha256");

	const partnerRequest = await request.post("/partnerRequests").send({
		id:"partner-request-test",email:"parceiro@teste.test",cnpj:"00000000000191",password:"senha-parceiro",
		parking:{name:"Estacionamento teste",address:"Rua teste"},spots:[],status:"pending"
	});
	assert.equal(partnerRequest.status,201);
	assert.equal(partnerRequest.body.passwordDigest,undefined);
	const partnerAccount = await request.post("/parkingAccounts").send({
		id:"parking-account-test",email:"parceiro@teste.test",cnpj:"00000000000191",
		partnerRequestId:"partner-request-test",parkingIds:[]
	});
	assert.equal(partnerAccount.status,201);
	assert.equal(partnerAccount.body.passwordDigest,undefined);
	const partnerLogin = await request.post("/auth/login").send({
		collection:"parkingAccounts",email:"parceiro@teste.test",password:"senha-parceiro"
	});
	assert.equal(partnerLogin.status,200);
	assert.equal(partnerLogin.body.passwordDigest,undefined);
});

test("rejeita coleções inexistentes", async () => {
	const response = await request.get("/colecao-inexistente");
	assert.equal(response.status, 404);
});
