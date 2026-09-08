"use client";

import { useForm, ValidationError } from "@formspree/react";
import { Loader2, Send } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const FORM_ID = "xbgjpyoo";
const errorCls = "mt-1.5 text-sm text-destructive";

export function ContactForm() {
  const [state, handleSubmit] = useForm(FORM_ID);

  const invalid = (field: string) => (state.errors?.getFieldErrors(field)?.length ?? 0) > 0;

  if (state.succeeded) {
    return (
      <div className="rounded-xl bg-secondary p-8 text-center" role="status">
        <p className="text-lg font-semibold text-foreground">
          Thanks. We&apos;ve received your message and will be in touch shortly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <input type="hidden" name="_subject" value="New enquiry from the Health Partners website" />

      <div>
        <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-foreground">
          Full name
        </label>
        <Input id="name" name="name" type="text" required aria-invalid={invalid("name")} />
        <ValidationError field="name" prefix="Name" errors={state.errors} className={errorCls} />
      </div>

      <div>
        <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-foreground">
          Email
        </label>
        <Input id="email" name="email" type="email" required aria-invalid={invalid("email")} />
        <ValidationError field="email" prefix="Email" errors={state.errors} className={errorCls} />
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
          aria-invalid={invalid("message")}
          className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
        />
        <ValidationError field="message" prefix="Message" errors={state.errors} className={errorCls} />
      </div>

      <ValidationError errors={state.errors} className="text-sm text-destructive" />

      <Button type="submit" disabled={state.submitting} className="w-full cursor-pointer font-semibold">
        {state.submitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Send className="mr-2 h-4 w-4" />}
        Send Message
      </Button>
    </form>
  );
}
