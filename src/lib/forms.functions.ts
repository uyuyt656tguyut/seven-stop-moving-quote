import { createServerFn } from "@tanstack/react-start";
import { contactSchema, quoteSchema } from "./forms";

export const submitQuote = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => quoteSchema.parse(d))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("quote_requests").insert({
      ...data,
      has_elevator: data.has_elevator === "ja",
      details: data.details ?? null,
    });
    if (error) {
      console.error("quote insert failed", error);
      return { ok: false as const };
    }
    return { ok: true as const };
  });

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => contactSchema.parse(d))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("contact_messages").insert({
      name: data.name, email: data.email, message: data.message,
      phone: data.phone ?? null, subject: data.subject ?? null,
    });
    if (error) {
      console.error("contact insert failed", error);
      return { ok: false as const };
    }
    return { ok: true as const };
  });
