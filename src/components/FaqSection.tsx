import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/siteContent';

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faqs" className="border-t border-[#E4E4E7] bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-[1160px] px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <p className="text-sm font-semibold text-[#B91C1C]">FAQs</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#18181B] text-balance sm:text-4xl">
              Straight answers.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#52525B]">
              Common questions on pricing, Dublin vs. remote sessions, and timelines.
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-[#E4E4E7] border-t border-b border-[#E4E4E7]">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openId === item.id;
                return (
                  <div key={item.id}>
                    <h3>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`faq-panel-${item.id}`}
                        id={`faq-btn-${item.id}`}
                        onClick={() => toggleItem(item.id)}
                        className="flex min-h-[56px] w-full items-center justify-between gap-4 py-4 text-left font-display text-base font-semibold text-[#18181B] hover:text-[#B91C1C] transition-colors sm:text-lg"
                      >
                        <span>{item.question}</span>
                        <ChevronDown
                          className={`h-5 w-5 shrink-0 text-[#B91C1C] transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </h3>

                    {isOpen && (
                      <div
                        id={`faq-panel-${item.id}`}
                        role="region"
                        aria-labelledby={`faq-btn-${item.id}`}
                        className="pb-5 pr-8 text-sm leading-relaxed text-[#52525B] sm:text-base"
                      >
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
