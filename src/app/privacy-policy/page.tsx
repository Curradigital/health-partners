import { createPageMetadata } from "@/lib/metadata";
import { PolicyPage } from '@/components/layout/PolicyPage';
import { contactInfo } from '@/content/site';

export const metadata = createPageMetadata({
  title: "Privacy Policy",
  description: "How Health Partners collects, uses, and protects personal and workplace health information.",
  path: "/privacy-policy",
});

export default function PrivacyPolicy() {
  return (
    <PolicyPage title="Privacy Policy">
      <p>This notice describes how information is handled on the Health Partners (Pty) Ltd website. For questions about a clinical record or a healthcare service, please contact our team directly.</p>
      <h2>Enquiries and appointment requests</h2>
      <p>When you send a form, the details you enter, such as your name, email, company, requested service, preferred date and message, are sent through Formspree to help our team respond and arrange services. Please use these forms for general enquiries and scheduling. Do not include medical records, identity documents or other sensitive personal information.</p>
      <p>Formspree processes submissions and technical information under its <a href="https://formspree.io/legal/privacy-policy/" rel="noopener noreferrer" target="_blank">privacy policy</a>. Information may be processed outside Botswana.</p>
      <h2>AI assistant</h2>
      <p>The assistant sends your question and up to six earlier question-and-answer pairs to Google Gemini to generate a response. It provides general education and is not a private clinical consultation. Do not enter confidential or identifying medical information.</p>
      <p>The website keeps the visible conversation in memory while you browse. Refreshing the page or choosing a new conversation clears it from the interface. This does not delete information already processed by Google; its handling depends on the applicable <a href="https://ai.google.dev/gemini-api/terms" rel="noopener noreferrer" target="_blank">Gemini API terms</a>.</p>
      <h2>Website operation</h2>
      <p>Our hosting and security services may process technical details such as your IP address, browser, requested pages and request times to deliver the site and prevent abuse. The website stores a local privacy-notice preference in your browser. No advertising or analytics trackers are currently installed in the site code.</p>
      <h2>External services</h2>
      <p>If you choose WhatsApp, email or an external link, that service handles your information under its own terms. Our website notices do not control those services.</p>
      <h2>Questions, corrections and deletion requests</h2>
      <p>Contact <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a> to ask about information you have sent us, retention, access, correction or deletion. Please identify the relevant enquiry without sending sensitive documents in your first message. We will explain the process and any applicable retention requirements.</p>
    </PolicyPage>
  );
}
