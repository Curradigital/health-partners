"use client";

import { useState, type FormEvent } from "react";
import { useForm, ValidationError } from "@formspree/react";
import { CalendarDays, Check, ChevronDown, Loader2 } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { contactInfo } from "@/content/site";
import { appointmentServices } from "@/content/appointment";
import { Calendar } from "./Calendar";

const FORM_ID = "xbgjpyoo";

const field =
  "h-11 w-full rounded-lg border border-input bg-transparent px-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20";

const labelCls = "mb-1.5 block text-sm font-medium text-foreground";
const errorCls = "mt-1.5 text-sm text-destructive";

function toISODate(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function prettyDate(d: Date) {
  return d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
}

export function AppointmentForm() {
  const [state, handleSubmit] = useForm(FORM_ID);
  const [date, setDate] = useState<Date | null>(null);
  const [service, setService] = useState("");
  const [dateError, setDateError] = useState(false);

  const invalid = (f: string) => (state.errors?.getFieldErrors(f)?.length ?? 0) > 0;

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    if (!date) {
      event.preventDefault();
      setDateError(true);
      return;
    }
    setDateError(false);
    handleSubmit(event);
  };

  if (state.succeeded && date) {
    return (
      <div className="rounded-2xl border border-border bg-card p-8 text-center lg:p-12" role="status">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-secondary">
          <Check className="h-7 w-7 text-primary" />
        </div>
        <h3 className="mt-5 text-xl font-bold text-foreground">Your appointment request has been received.</h3>
        <p className="mx-auto mt-3 max-w-md leading-relaxed text-muted-foreground">
          We&apos;ll confirm your visit for{" "}
          <strong className="font-semibold text-foreground">{prettyDate(date)}</strong>
          {service ? ` (${service})` : ""} by phone or email.
        </p>
        <p className="mt-4 text-sm text-muted-foreground">
          Need it sooner? Call{" "}
          <a href={`tel:${contactInfo.phonePrimary.replace(/\s+/g, "")}`} className="font-semibold text-primary">
            {contactInfo.phonePrimary}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
      {/* Calendar */}
      <div className="rounded-2xl border border-border bg-card p-6">
        <p className="font-script text-xl text-accent-blue">Choose a day</p>
        <p className="mt-1 text-sm font-medium text-foreground">
          {date ? prettyDate(date) : "No date selected yet"}
        </p>
        <div className="mt-5">
          <Calendar value={date} onChange={setDate} />
        </div>
        <p className="mt-5 border-t border-border pt-4 text-xs leading-relaxed text-muted-foreground">
          Visits run {contactInfo.businessHours}. Saturdays by arrangement. We&apos;ll confirm your exact time when we call.
        </p>
      </div>

      {/* Form */}
      <form
        onSubmit={onSubmit}
        className="flex flex-col gap-5 rounded-2xl border border-border bg-card p-6 lg:p-8"
      >
        <input type="hidden" name="_subject" value="New appointment request from the Health Partners website" />
        <input type="hidden" name="date" value={date ? toISODate(date) : ""} />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className={labelCls}>
              Full name <span className="text-destructive">*</span>
            </label>
            <Input id="name" name="name" type="text" required placeholder="Enter your full name" className={field} aria-invalid={invalid("name")} />
            <ValidationError field="name" prefix="Name" errors={state.errors} className={errorCls} />
          </div>
          <div>
            <label htmlFor="email" className={labelCls}>
              Email address <span className="text-destructive">*</span>
            </label>
            <Input id="email" name="email" type="email" required placeholder="Enter your email address" className={field} aria-invalid={invalid("email")} />
            <ValidationError field="email" prefix="Email" errors={state.errors} className={errorCls} />
          </div>
        </div>

        <div>
          <label htmlFor="service" className={labelCls}>
            Service required <span className="text-destructive">*</span>
          </label>
          <div className="relative">
            <select
              id="service"
              name="service"
              required
              value={service}
              onChange={(e) => setService(e.target.value)}
              className={cn(field, "appearance-none pr-10")}
            >
              <option value="" disabled>
                Select a service
              </option>
              {appointmentServices.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          </div>
          <ValidationError field="service" prefix="Service" errors={state.errors} className={errorCls} />
        </div>

        <div>
          <label className={labelCls}>
            Appointment date <span className="text-destructive">*</span>
          </label>
          <div
            className={cn(
              "flex h-11 items-center gap-2.5 rounded-lg border px-3 text-sm",
              date ? "border-input text-foreground" : "border-input text-muted-foreground",
              dateError && "border-destructive",
            )}
          >
            <CalendarDays className="h-4 w-4 shrink-0 text-primary" />
            {date ? prettyDate(date) : "Pick a date from the calendar"}
          </div>
          {dateError && <p className={errorCls}>Pick an appointment date from the calendar.</p>}
        </div>

        <div>
          <label htmlFor="message" className={labelCls}>
            Additional message <span className="font-normal text-muted-foreground">(optional)</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            placeholder="Workforce size, location, anything else we should know"
            className={cn(field, "h-auto py-2.5")}
          />
          <ValidationError field="message" prefix="Message" errors={state.errors} className={errorCls} />
        </div>

        <ValidationError errors={state.errors} className="text-sm text-destructive" />

        <Button type="submit" disabled={state.submitting} className="mt-1 h-11 w-full cursor-pointer font-semibold">
          {state.submitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <CalendarDays className="mr-2 h-4 w-4" />}
          Book appointment
        </Button>
      </form>
    </div>
  );
}
