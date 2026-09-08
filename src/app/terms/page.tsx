import { createPageMetadata } from "@/lib/metadata";
import { PolicyPage } from '@/components/layout/PolicyPage';
import { contactInfo } from '@/content/site';

export const metadata = createPageMetadata({
  title: "Terms of Service",
  description: "Terms governing the use of Health Partners' website and services.",
  path: "/terms",
});

export default function Terms() {
  return (
    <PolicyPage title="Terms of Service">
      <p>This website provides information about Health Partners (Pty) Ltd and a way to enquire about workplace healthcare services in Botswana.</p>
      <h2>Health information</h2>
      <p>Website content and AI-generated answers are general information. They do not provide a diagnosis, prescription, treatment plan or clinician-patient consultation. AI responses may contain mistakes. Consult a qualified healthcare professional about personal medical decisions, and seek urgent medical help in an emergency.</p>
      <h2>Appointment requests</h2>
      <p>Submitting a request does not confirm an appointment or guarantee a particular date, time or service. Our team must confirm availability and arrangements directly. Service scope, fees and any cancellation terms are agreed separately with the team.</p>
      <h2>Using the website</h2>
      <p>Provide accurate contact information and use the website for lawful enquiries. Do not submit another person&apos;s private information without authority, attempt to access restricted systems, or use automated requests to disrupt the website or assistant. We may limit requests to protect availability.</p>
      <h2>Availability and external services</h2>
      <p>Features may be temporarily unavailable or change over time. External services, including Formspree, Google Gemini and WhatsApp, operate under their own terms. Contact our team if you need to confirm information displayed on the site.</p>
      <h2>Contact</h2>
      <p>For questions about these terms or a service, email <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a> or call <a href={`tel:${contactInfo.phonePrimary.replace(/\s+/g, '')}`}>{contactInfo.phonePrimary}</a>.</p>
    </PolicyPage>
  );
}
