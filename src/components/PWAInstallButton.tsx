import React, { useState } from 'react';
import { Download, Smartphone, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

export const PWAInstallButton: React.FC = () => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  const buttonClasses =
    'inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#E4E4E7] bg-white px-3.5 py-2 text-xs font-medium text-[#18181B] hover:bg-[#F4F4F5] transition-colors whitespace-nowrap shrink-0';

  if (isInstallable) {
    return (
      <button type="button" onClick={install} className={buttonClasses}>
        <Download className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Install App</span>
      </button>
    );
  }

  return (
    <>
      <button type="button" onClick={() => setShowGuide(true)} className={buttonClasses}>
        {isIOS ? (
          <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
        ) : (
          <Download className="h-3.5 w-3.5" aria-hidden="true" />
        )}
        <span>{isIOS ? 'Install on iOS' : 'Install Checkup App'}</span>
      </button>

      {showGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#18181B]/70 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pwa-install-title"
        >
          <div className="w-full max-w-sm rounded-2xl border border-[#E4E4E7] bg-white p-6 text-[#18181B] shadow-xl">
            <div className="flex items-start justify-between gap-4">
              <h3 id="pwa-install-title" className="font-display text-lg font-bold text-[#18181B]">
                Install Leadership Checkup App
              </h3>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                aria-label="Close installation guide"
                className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg text-[#52525B] hover:bg-[#F4F4F5] hover:text-[#18181B]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            {isIOS ? (
              <ol className="mt-3 space-y-2 text-sm text-[#52525B] leading-relaxed">
                <li>1. Tap the Share button in the Safari toolbar.</li>
                <li>2. Scroll down and select Add to Home Screen.</li>
                <li>3. Tap Add to keep the Team Checkup and DiSC® Guide offline.</li>
              </ol>
            ) : (
              <p className="mt-3 text-sm text-[#52525B] leading-relaxed">
                This site is an installable Progressive Web App. Use your browser&apos;s install icon in the address bar (Chrome or Edge) or &ldquo;Add to Home Screen&rdquo; on mobile to run it offline.
              </p>
            )}
            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="mt-5 min-h-[44px] w-full rounded-lg bg-[#B91C1C] py-2.5 text-sm font-semibold text-white hover:bg-[#991B1B] transition-colors"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </>
  );
};
