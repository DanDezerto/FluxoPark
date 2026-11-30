export const EMAIL_INPUT_PATTERN = "[^@\\s]+@[^@\\s]+\\.[^@\\s]+";

export function isValidEmail(value) {
	const email = value.trim();
	if (email.length > 254) return false;
	const [localPart, ...domainParts] = email.split("@");
	if (!localPart || localPart.length > 64 || domainParts.length !== 1) return false;
	const domain = domainParts[0];
	if (!domain || domain.length > 253 || domain.includes("..") || localPart.startsWith(".") || localPart.endsWith(".") || localPart.includes("..")) return false;
	if (!/^[a-z\d.!#$%&'*+/=?^_`{|}~-]+$/i.test(localPart)) return false;
	const labels = domain.split(".");
	return labels.length > 1 && labels.every(label =>
		label.length > 0 &&
		label.length <= 63 &&
		/^[a-z\d](?:[a-z\d-]*[a-z\d])?$/i.test(label)
	) && /^[a-z]{2,63}$/i.test(labels.at(-1));
}

export function formatBrazilianPhone(value) {
	let digits = value.replace(/\D/g, "");
	const hasPlusPrefix = /^\s*\+/.test(value);
	if (hasPlusPrefix && digits.length <= 2 && "55".startsWith(digits)) return `+${digits}`;
	const explicitlyBrazilian = hasPlusPrefix && digits.startsWith("55") || digits.startsWith("0055") || (digits.startsWith("55") && digits.length > 11);
	if (digits.startsWith("0055")) digits = digits.slice(4);
	else if (explicitlyBrazilian && digits.startsWith("55")) digits = digits.slice(2);
	digits = digits.slice(0, 11);
	if (!digits) return hasPlusPrefix ? "+" : "";
	const areaCode = digits.slice(0, 2);
	const subscriber = digits.slice(2);
	if (!areaCode) return `+55 (${digits}`;
	if (!subscriber) return `+55 (${areaCode})`;
	if (subscriber.length <= 4) return `+55 (${areaCode}) ${subscriber}`;
	const subscriberLength = subscriber.length > 8 ? 5 : 4;
	return `+55 (${areaCode}) ${subscriber.slice(0, subscriberLength)}-${subscriber.slice(subscriberLength)}`;
}

export function isValidBrazilianPhone(value) {
	const digits = value.replace(/\D/g, "");
	const nationalNumber = digits.startsWith("55") && digits.length > 11 ? digits.slice(2) : digits;
	return /^[1-9]{2}9\d{8}$/.test(nationalNumber);
}

export function formatCpf(value) {
	const digits = value.replace(/\D/g, "").slice(0, 11);
	if (digits.length > 9) return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6, 9)}-${digits.slice(9)}`;
	if (digits.length > 6) return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6)}`;
	if (digits.length > 3) return `${digits.slice(0, 3)}.${digits.slice(3)}`;
	return digits;
}

export function isValidCpf(value) {
	const cpf = value.replace(/\D/g, "");
	if (!/^\d{11}$/.test(cpf) || /^(\d)\1{10}$/.test(cpf)) return false;
	const calculateDigit = length => {
		let total = 0;
		for (let index = 0; index < length; index += 1) {
			total += Number(cpf[index]) * (length + 1 - index);
		}
		const remainder = (total * 10) % 11;
		return remainder === 10 ? 0 : remainder;
	};
	return calculateDigit(9) === Number(cpf[9]) && calculateDigit(10) === Number(cpf[10]);
}

export function formatBrazilianDateInput(value) {
	const digits = value.replace(/\D/g, "").slice(0, 8);
	if (digits.length > 4) return `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`;
	if (digits.length > 2) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
	return digits;
}
