import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CORE_SERVICES } from '../data/siteContent';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  return (
    <section id="services" className="border-t border-[#E4E4E7] bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-[1160px] px-6">
        <div className="max-w-xl">
          <p className="text-sm font-semibold text-[#1D4ED8]">Services</p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#18181B] text-balance sm:text-4xl">
            How we can work together.
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {CORE_SERVICES.map((service) => (
            <article
              key={service.id}
              className="flex flex-col justify-between rounded-2xl border border-[#E4E4E7] bg-[#F8FAFC] p-7 sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-mono font-semibold text-[#1D4ED8] tabular-nums">
                    {service.number}
                  </span>
                  <span className="font-medium text-[#52525B] tabular-nums">
                    {service.duration}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-[#18181B] sm:text-2xl">
                  {service.title}
                </h3>

                <p className="mt-1.5 text-sm font-semibold text-[#1D4ED8]">{service.whoFor}</p>

                <p className="mt-4 text-sm leading-relaxed text-[#52525B] sm:text-base">
                  {service.description}
                </p>
              </div>

              <div className="mt-8 pt-2">
                <button
                  type="button"
                  onClick={() => onSelectService(service.title)}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#1D4ED8] bg-white px-4 py-2.5 text-sm font-semibold text-[#1D4ED8] hover:bg-[#1D4ED8] hover:text-white transition-colors whitespace-nowrap"
                >
                  <span>{service.ctaLabel}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
