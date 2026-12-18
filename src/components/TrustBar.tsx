import React from 'react';
import { ACCREDITATIONS, TRUST_CLIENTS } from '../data/siteContent';

export const TrustBar: React.FC = () => {
  return (
    <section
      aria-label="Client organisations and coaching accreditations"
      className="border-y border-[#E4E4E7] bg-[#F8FAFC] py-7"
    >
      <div className="mx-auto max-w-[1160px] px-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-x-8 gap-y-2">
            {TRUST_CLIENTS.map((company) => (
              <span
                key={company}
                className="font-display text-sm font-semibold text-[#52525B]"
              >
                {company}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-[#B91C1C]">
            {ACCREDITATIONS.map((item, idx) => (
              <React.Fragment key={item}>
                <span>{item}</span>
                {idx < ACCREDITATIONS.length - 1 && (
                  <span aria-hidden="true" className="text-[#CBD5E1]">
                    ·
                  </span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
