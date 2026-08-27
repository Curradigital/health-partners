"use server";

import { createClient } from "@/lib/supabase/server";
import { leadSchema } from "./schema";

export type SubmitLeadState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<"name" | "email" | "company" | "message", string[]>>;
};

export async function submitLead(_prevState: SubmitLeadState, formData: FormData): Promise<SubmitLeadState> {
  const validated = leadSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    company: formData.get("company"),
    message: formData.get("message"),
  });

  if (!validated.success) {
    return {
      status: "error",
      errors: validated.error.flatten().fieldErrors,
    };
  }

  const supabase = await createClient();

  if (!supabase) {
    return {
      status: "error",
      message: "This form isn't connected yet — please call or WhatsApp us instead.",
    };
  }

  const { error } = await supabase.from("leads").insert({
    name: validated.data.name,
    email: validated.data.email,
    company: validated.data.company || null,
    message: validated.data.message,
    source: "contact_page",
  });

  if (error) {
    return {
      status: "error",
      message: "Something went wrong on our end — please try again or call us directly.",
    };
  }

  return {
    status: "success",
    message: "Thanks — we've received your message and will be in touch shortly.",
  };
}
