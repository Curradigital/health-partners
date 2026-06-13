'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';

export function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Only show if not previously accepted
    const consent = localStorage.getItem('cookie-consent');
    if (!consent) {
      setIsVisible(true);
    }
  }, []);

  const acceptCookies = () => {
    localStorage.setItem('cookie-consent', 'true');
    setIsVisible(false);
  };

  const rejectCookies = () => {
    localStorage.setItem('cookie-consent', 'false');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 w-full bg-slate-900/95 backdrop-blur-md text-slate-50 p-6 z-[100] border-t border-slate-800 shadow-2xl">
      <div className="container mx-auto max-w-7xl flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-sm text-slate-300 md:pr-12">
          <p className="font-semibold text-white text-base mb-1">Strictly Compliant Consent</p>
          We use cookies and similar technologies to ensure ISO compliance standards are met, improve your enterprise procurement experience, and analyze our traffic. By clicking &quot;Accept All&quot;, you consent to our use of cookies.
        </div>
        <div className="flex flex-col sm:flex-row gap-3 min-w-fit w-full md:w-auto">
          <Button onClick={rejectCookies} variant="outline" className="border-slate-700 text-slate-300 hover:text-white hover:bg-slate-800">
            Reject Non-Essential
          </Button>
          <Button onClick={acceptCookies} className="bg-primary hover:bg-primary/90 text-white">
            Accept All
          </Button>
        </div>
      </div>
    </div>
  );
}
