import { z } from "zod";

export const SERVICE_OPTIONS = ["Privatumzug", "Fernumzug", "Firmenumzug", "Verpackung & Auspackservice", "Reinigung", "Entrümpelung", "Malerarbeiten"] as const;
export const APARTMENT_TYPES = ["1-Zimmer", "2-Zimmer", "3-Zimmer", "4-Zimmer", "5+ Zimmer", "Haus", "Büro"] as const;

const phone = z.string().trim().min(6, "Bitte gültige Telefonnummer angeben").max(30).regex(/^[+0-9 ()/-]+$/, "Bitte gültige Telefonnummer angeben");

export const quoteSchema = z.object({
  full_name: z.string().trim().min(2, "Bitte Namen angeben").max(100),
  phone,
  email: z.string().trim().email("Ungültige E-Mail-Adresse").max(255),
  from_address: z.string().trim().min(5, "Bitte Auszugsadresse angeben").max(200),
  to_address: z.string().trim().min(5, "Bitte Einzugsadresse angeben").max(200),
  apartment_type: z.enum(APARTMENT_TYPES, { message: "Bitte Wohnungstyp wählen" }),
  living_area: z.coerce.number({ message: "Bitte Fläche angeben" }).int().min(5, "Mindestens 5 m²").max(2000),
  floor: z.coerce.number({ message: "Bitte Etage angeben" }).int().min(-2).max(60),
  has_elevator: z.enum(["ja", "nein"], { message: "Bitte auswählen" }),
  moving_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Bitte Datum wählen"),
  services: z.array(z.enum(SERVICE_OPTIONS)).min(1, "Bitte mindestens eine Leistung wählen"),
  details: z.string().trim().max(2000).optional(),
});
export type QuoteInput = z.input<typeof quoteSchema>;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Bitte Namen angeben").max(100),
  email: z.string().trim().email("Ungültige E-Mail-Adresse").max(255),
  phone: z.string().trim().max(30).optional(),
  subject: z.string().trim().max(150).optional(),
  message: z.string().trim().min(10, "Nachricht zu kurz").max(2000),
});
