import React from 'react';
import { CASE_STUDIES } from '../data/siteContent';

export const CaseStudiesSection: React.FC = () => {
  return (
    <section id="results" className="border-t border-[#E4E4E7] bg-[#F8FAFC] py-16 lg:py-24">
      <div className="mx-auto max-w-[1160px] px-6">
        <div className="max-w-xl">
          <p className="text-sm font-semibold text-[#B91C1C]">Before &amp; After</p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#18181B] text-balance sm:text-4xl">
            Measurable client results.
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {CASE_STUDIES.map((cs) => (
            <article
              key={cs.id}
              className="flex flex-col justify-between rounded-2xl border border-[#E4E4E7] bg-white p-7"
            >
              <div className="space-y-4">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#71717A]">
                    The Challenge
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#3F3F46]">{cs.challenge}</p>
                </div>

                <div className="border-t border-[#F4F4F5] pt-4">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#71717A]">
                    What We Did
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#3F3F46]">{cs.whatWeDid}</p>
                </div>

                <div className="border-t border-[#F4F4F5] pt-4">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#B91C1C]">
                    The Result
                  </h3>
                  <p className="mt-1 text-sm font-semibold leading-relaxed text-[#18181B]">
                    {cs.result}
                  </p>
                </div>
              </div>

              <footer className="mt-6 border-t border-[#E4E4E7] pt-4">
                <p className="font-display text-sm font-bold text-[#18181B]">{cs.clientName}</p>
                <p className="mt-0.5 text-xs text-[#71717A]">
                  {cs.jobTitle} · {cs.company}
                </p>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
