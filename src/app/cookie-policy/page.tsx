import { createPageMetadata } from "@/lib/metadata";
import { PolicyPage } from '@/components/layout/PolicyPage';
import Link from 'next/link';

export const metadata = createPageMetadata({
  title: "Cookie Policy",
  description: "How Health Partners uses cookies and similar technologies on this website.",
  path: "/cookie-policy",
});

export default function CookiePolicy() {
  return (
    <PolicyPage title="Cookie Policy">
      <p>Cookies and local storage allow a browser to remember information between visits. This website currently uses local storage to remember that you have dismissed its privacy notice.</p>
      <h2>What this site stores</h2>
      <p>The entry named <code>cookie-consent</code> records your privacy-notice preference. It contains no contact details or assistant messages and remains until you clear the site&apos;s browser data. The assistant conversation is held in page memory only and resets on refresh.</p>
      <h2>Analytics and advertising</h2>
      <p>No analytics or advertising trackers are currently installed in this website. If optional tracking is introduced, this notice and any required choices will need to be updated before it is enabled.</p>
      <h2>External services and browser controls</h2>
      <p>Services you choose to use, such as Formspree or WhatsApp, may use their own storage and security technologies. You can manage cookies and clear local storage through your browser settings. Clearing site data makes the privacy notice appear again.</p>
      <p>For information about enquiries and the AI assistant, read our <Link prefetch={false} href="/privacy-policy">Privacy Policy</Link>.</p>
    </PolicyPage>
  );
}
