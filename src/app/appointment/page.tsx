import { createPageMetadata } from "@/lib/metadata";

import { appointmentContent } from "@/content/appointment";
import { AppointmentForm } from "./AppointmentForm";

export const metadata = createPageMetadata({
  title: "Make an Appointment",
  description:
    "Book an on-site occupational health or primary care visit with Health Partners. Choose a date, tell us what you need, and we'll confirm by phone or email.",
  path: "/appointment",
});

export default function Appointment() {
  return (
    <div className="flex w-full flex-col items-center bg-background py-16 lg:py-24">
      <div className="container mx-auto max-w-5xl px-5 sm:px-8">
        <div className="mb-12 max-w-2xl">
          <p className="font-script text-2xl text-accent-blue">{appointmentContent.eyebrow}</p>
          <h1 className="mt-2 text-3xl font-bold leading-tight text-foreground lg:text-4xl">
            {appointmentContent.heading}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{appointmentContent.intro}</p>
        </div>

        <AppointmentForm />
      </div>
    </div>
  );
}
