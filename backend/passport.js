const passport = require("passport");
const {Strategy:JwtStrategy, ExtractJwt} = require("passport-jwt");
const {getSecret, issuer, audience} = require("./token");

passport.use(new JwtStrategy({
	jwtFromRequest:ExtractJwt.fromAuthHeaderAsBearerToken(),
	secretOrKey:getSecret(),
	algorithms:["HS256"],
	issuer,
	audience
}, (payload, done) => {
	if (typeof payload.sub !== "string" || typeof payload.accountId !== "string" ||
		!["driver", "parking", "admin"].includes(payload.role) || !Array.isArray(payload.parkingIds)) {
		return done(null, false);
	}
	return done(null, {id:payload.sub, accountId:payload.accountId, parkingIds:payload.parkingIds, role:payload.role});
}));

function isPublicRegistration(method, path) {
	return (
		method === "POST" && (
			path === "/auth/login" ||
			path === "/users" ||
			path === "/admin/register" ||
			path === "/partnerRequests"
		)
	) || (method === "GET" && path === "/payment-config");
}

const permissions = {
	driver: {
		parkings:["GET"],
		spots:["GET"],
		reviews:["GET"],
		reservations:["GET","POST","PATCH"],
		paymentMethods:["GET","POST","PATCH","DELETE"],
		"checkout-sessions":["POST"],
		payments:["GET","POST"],
		reports:["GET","POST"],
		users:["GET","PATCH"]
	},
	parking: {
		parkings:["GET","POST","PATCH","DELETE"],
		spots:["GET","POST","PATCH","DELETE"],
		parkingAccounts:["GET","PATCH"]
	}
};

function hasPermission(user, method, path) {
	if (user.role === "admin") return true;
	const [,collection,id] = path.split("/");
	const allowedMethods = permissions[user.role]?.[collection];
	if (!allowedMethods?.includes(method)) return false;
	if (["users","parkingAccounts"].includes(collection) && !id && user.role !== "admin") return false;
	if (collection === "users" && id && id !== user.id) return false;
	if (collection === "parkingAccounts" && id && id !== user.id && id !== user.accountId) return false;
	if (user.role === "parking" && collection === "parkings" && id && !user.parkingIds.includes(id)) return false;
	return true;
}

function authenticateApi(request, response, next) {
	if (isPublicRegistration(request.method, request.path)) return next();
	passport.authenticate("jwt",{session:false},(error,user) => {
		if (error) return next(error);
		if (!user) return response.status(401).json({error:"Autenticação necessária. Entre novamente."});
		if (!hasPermission(user,request.method,request.path)) {
			return response.status(403).json({error:"Seu perfil não tem permissão para esta operação."});
		}
		request.user = user;
		if (user.role === "driver" && request.method === "POST" && ["reservations","reports","paymentMethods"].includes(request.path.split("/")[1])) {
			request.body ||= {};
			if (request.path.split("/")[1] === "reservations" || request.path.split("/")[1] === "reports") request.body.driverId = user.id;
			if (request.path.split("/")[1] === "paymentMethods") request.body.userId = user.accountId;
		}
		if (user.role === "driver" && ["reservations","reports"].includes(request.path.split("/")[1])) {
			request.query.driverId = user.id;
		}
		if (user.role === "driver" && request.path.split("/")[1] === "paymentMethods") {
			request.query.userId = user.id;
		}
		next();
	})(request,response,next);
}

module.exports = {authenticateApi, passport};
