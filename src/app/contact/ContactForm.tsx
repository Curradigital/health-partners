"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { Loader2, Send } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { submitLead, type SubmitLeadState } from "./actions";

const initialState: SubmitLeadState = { status: "idle" };

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" disabled={pending} className="w-full cursor-pointer font-semibold">
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Send className="mr-2 h-4 w-4" />}
      Send Message
    </Button>
  );
}

export function ContactForm() {
  const [state, formAction] = useActionState(submitLead, initialState);

  if (state.status === "success") {
    return (
      <div className="rounded-xl bg-secondary p-8 text-center" role="status">
        <p className="text-lg font-semibold text-foreground">{state.message}</p>
      </div>
    );
  }

  return (
    <form action={formAction} className="flex flex-col gap-5" noValidate>
      <div>
        <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-foreground">
          Full name
        </label>
        <Input id="name" name="name" type="text" required aria-invalid={!!state.errors?.name} />
        {state.errors?.name && <p className="mt-1.5 text-sm text-destructive">{state.errors.name[0]}</p>}
      </div>

      <div>
        <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-foreground">
          Email
        </label>
        <Input id="email" name="email" type="email" required aria-invalid={!!state.errors?.email} />
        {state.errors?.email && <p className="mt-1.5 text-sm text-destructive">{state.errors.email[0]}</p>}
      </div>

      <div>
        <label htmlFor="company" className="mb-1.5 block text-sm font-medium text-foreground">
          Company <span className="font-normal text-muted-foreground">(optional)</span>
        </label>
        <Input id="company" name="company" type="text" />
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-foreground">
          How can we help?
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          aria-invalid={!!state.errors?.message}
          className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
        />
        {state.errors?.message && <p className="mt-1.5 text-sm text-destructive">{state.errors.message[0]}</p>}
      </div>

      {state.status === "error" && state.message && (
        <p className="text-sm text-destructive" role="alert">
          {state.message}
        </p>
      )}

      <SubmitButton />
    </form>
  );
}
