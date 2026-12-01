import { z } from "zod";
import {isValidBrazilianPhone, isValidEmail} from "./formFormatting.js";

export const reservationSchema = z.object({
	reservationDate: z.string().min(1, "Selecione a data da reserva."),
	driverName: z.string().trim().min(2, "Informe seu nome completo.").max(100, "O nome pode ter até 100 caracteres."),
	driverEmail: z.string().trim().max(160, "O e-mail pode ter até 160 caracteres.").refine(isValidEmail, "Informe um e-mail válido, incluindo um domínio como exemplo.com."),
	driverPhone: z.string().trim().refine(isValidBrazilianPhone, "Informe um celular brasileiro válido com DDI +55, DDD e número.")
});
