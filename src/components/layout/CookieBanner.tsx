'use client';

import { useState, useSyncExternalStore } from 'react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

function subscribe(callback: () => void) {
  window.addEventListener('storage', callback);
  return () => window.removeEventListener('storage', callback);
}
function getPreference() {
  try { return localStorage.getItem('cookie-consent'); } catch { return null; }
}

export function CookieBanner() {
  const preference = useSyncExternalStore(subscribe, getPreference, () => 'pending');
  const [dismissed, setDismissed] = useState(false);

  const acceptCookies = () => {
    try { localStorage.setItem('cookie-consent', 'acknowledged'); } catch { /* Dismiss for this visit. */ }
    setDismissed(true);
  };

  if (preference || dismissed) return null;

  return (
    <div className="fixed bottom-0 left-0 w-full bg-slate-900/95 backdrop-blur-md text-slate-50 p-6 z-[100] border-t border-slate-800 shadow-2xl">
      <div className="container mx-auto max-w-7xl flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-sm text-slate-300 md:pr-12">
          <p className="font-semibold text-white text-base mb-1">We value your privacy</p>
          We store your privacy-notice preference in this browser. No analytics or advertising trackers are currently installed. <Link prefetch={false} href="/privacy-policy" className="underline underline-offset-4">Read our privacy policy</Link>.
        </div>
        <div className="flex flex-col sm:flex-row gap-3 min-w-fit w-full md:w-auto">
          <Button onClick={acceptCookies} className="cursor-pointer bg-primary-readable hover:bg-primary-readable/90 text-white">
            Got it
          </Button>
        </div>
      </div>
    </div>
  );
}
