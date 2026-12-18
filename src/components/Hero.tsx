import React, { useState } from 'react';
import { ArrowRight, Play, X } from 'lucide-react';
import { MEDIA, ROI_RESEARCH, SITE_CONFIG } from '../data/siteContent';

interface HeroProps {
  onBookClick: () => void;
  onQuizClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onBookClick, onQuizClick }) => {
  const [imgError, setImgError] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);

  return (
    <section id="top" className="bg-white">
      <div className="mx-auto max-w-[1160px] px-6 pt-14 pb-16 lg:pt-24 lg:pb-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Column */}
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold tracking-wide text-[#B91C1C]">
              {SITE_CONFIG.practiceSubtitle}
            </p>

            <h1
              className="mt-4 font-display font-bold tracking-tight text-[#18181B] text-balance"
              style={{ fontSize: 'clamp(2.35rem, 4.2vw, 3.75rem)', lineHeight: 1.08 }}
            >
              {SITE_CONFIG.oneLineHook}
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#52525B] sm:text-lg">
              {SITE_CONFIG.subHeadline}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex min-h-[48px] items-center justify-center rounded-lg bg-[#B91C1C] px-6 py-3 text-sm font-semibold text-white hover:bg-[#991B1B] transition-colors whitespace-nowrap shrink-0 sm:text-base"
              >
                Book a 15-Min Chemistry Call
              </button>

              <button
                type="button"
                onClick={onQuizClick}
                className="inline-flex min-h-[48px] items-center gap-2 px-2 py-3 text-sm font-semibold text-[#18181B] hover:text-[#B91C1C] transition-colors whitespace-nowrap shrink-0 group sm:text-base"
              >
                <span>Take the 2-Min Leadership Checkup</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>

          {/* Right Column: Clean Portrait / 60s Intro Video */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl bg-[#F4F4F5] aspect-[4/3]">
              {!imgError ? (
                <img
                  src={MEDIA.facilitatorPortrait}
                  alt="Beth Maguire, Executive and Leadership Coach in Dublin, Ireland"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center p-6 text-center">
                  <span className="font-display text-lg font-semibold text-[#B91C1C]">
                    {SITE_CONFIG.coachName} · 60-Second Intro
                  </span>
                </div>
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-[#18181B]/75 via-[#18181B]/10 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
                <div className="text-white">
                  <p className="text-xs font-medium text-white/85">60-Second Intro</p>
                  <p className="mt-0.5 font-display text-base font-semibold">
                    How we work together
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setVideoOpen(true)}
                  aria-label="Play 60-second introduction video from Beth Maguire"
                  className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-[#B91C1C] shadow-md hover:bg-[#FEF2F2] transition-transform hover:scale-105"
                >
                  <Play className="h-5 w-5 fill-current ml-0.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Clean Minimal ROI Research Strip */}
        <div className="mt-14 grid grid-cols-1 gap-8 border-t border-[#E4E4E7] pt-10 md:grid-cols-3">
          {ROI_RESEARCH.map((item) => (
            <div key={item.stat}>
              <div className="flex items-baseline gap-2.5">
                <span className="font-display text-3xl font-bold text-[#B91C1C] tabular-nums">
                  {item.stat}
                </span>
                <span className="text-xs font-medium text-[#71717A]">{item.source}</span>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-[#3F3F46]">{item.claim}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 60-Second Intro Video Modal */}
      {videoOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#18181B]/75 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="intro-video-title"
        >
          <div className="w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E4E4E7] px-6 py-4">
              <div>
                <h2 id="intro-video-title" className="font-display text-lg font-bold text-[#18181B]">
                  60-Second Intro: Beth Maguire
                </h2>
                <p className="text-xs text-[#52525B]">
                  Executive Coaching Dublin &amp; Leadership Coach Ireland
                </p>
              </div>
              <button
                type="button"
                onClick={() => setVideoOpen(false)}
                aria-label="Close introduction modal"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-[#52525B] hover:bg-[#F4F4F5] hover:text-[#18181B]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              <div className="rounded-xl bg-[#18181B] aspect-video flex flex-col items-center justify-center p-6 text-center text-white">
                <p className="text-xs font-medium uppercase tracking-wider text-[#FCA5A5]">
                  60-Second Video Placeholder
                </p>
                <p className="mt-2 max-w-md font-display text-lg font-semibold">
                  Embed your Loom, Vimeo, or YouTube introduction here
                </p>
                <p className="mt-2 max-w-md text-sm text-[#D4D4D8] leading-relaxed">
                  &ldquo;When leaders step out of daily firefighting and give their teams clear priorities and honest feedback, performance rises and the whole business breathes easier.&rdquo;
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <p className="text-sm text-[#52525B]">
                  Ready for a quick chat about your team?
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setVideoOpen(false);
                    onBookClick();
                  }}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#B91C1C] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#991B1B] transition-colors"
                >
                  Book a 15-Min Chemistry Call
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
