const demoSessionKey = "fluxopark-demo-session";

function createId(prefix) {
	return `${prefix}-${window.crypto?.randomUUID?.() || Math.random().toString(36).slice(2, 12)}`;
}

async function request(path, options) {
	const session = readDemoSession();
	const headers = new Headers(options?.headers || {});
	if (session?.token) headers.set("Authorization", `Bearer ${session.token}`);
	const response = await fetch(`/api/${path}`, {...options,headers});
	if (!response.ok) {
		const details = await response.text();
		let message = details;
		try {
			message = JSON.parse(details).error || details;
		} catch {
			message = details;
		}
		if (response.status === 401 && session?.token && path !== "auth/login") {
			endDemoSession();
			const loginPage = session.type === "admin" ? "loginAdministrador.html" : session.type === "parking" ? "loginEstacionamento.html" : "loginUsuario.html";
			window.location.assign(loginPage);
		}
		throw new Error(message || `Falha na API local (${response.status}).`);
	}
	return response.status === 204 ? null : response.json();
}

export async function registerDemoAccount(collection, details, password) {
	const account = {
		...details,
		id: createId(collection === "users" ? "user" : "partner"),
		createdAt: new Date().toISOString()
	};
	await request(collection, {
		method: "POST",
		headers: {"Content-Type": "application/json"},
		body: JSON.stringify({...account, password})
	});
	return account;
}

export async function registerDemoAdministrator(details, password, registrationCode) {
	const account = {
		...details,
		id: createId("admin"),
		createdAt: new Date().toISOString()
	};
	await request("admin/register", {
		method: "POST",
		headers: {"Content-Type": "application/json"},
		body: JSON.stringify({account: {...account, password}, registrationCode})
	});
	return account;
}

export async function authenticateDemoAccount(collection, email, password) {
	const result = await request("auth/login", {
		method: "POST",
		headers: {"Content-Type": "application/json"},
		body: JSON.stringify({collection, email:email.trim(), password})
	});
	const accountType = collection === "users" ? "driver" : collection === "administrators" ? "admin" : "parking";
	startDemoSession(result.account,accountType,result.token);
	return result.account;
}

export function readDemoSession(expectedType) {
	const value = window.localStorage.getItem(demoSessionKey);
	if (!value) return null;
	try {
		const session = JSON.parse(value);
		if (!session.id || typeof session.token !== "string" || !["driver", "parking", "admin"].includes(session.type) || (expectedType && session.type !== expectedType)) return null;
		return session;
	} catch (error) {
		console.error("A sessão demonstrativa salva está inválida.", error);
		return null;
	}
}

export function endDemoSession() {
	window.localStorage.removeItem(demoSessionKey);
}

export function startDemoSession(account, type, token) {
	if (!token) throw new Error("Não foi possível iniciar uma sessão sem token de autenticação.");
	window.localStorage.setItem(demoSessionKey, JSON.stringify({id: account.id, type,token}));
}

export {createId as createDemoId, request as demoRequest};
