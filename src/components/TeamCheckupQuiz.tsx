import React, { useMemo, useState } from 'react';
import { ArrowRight, Check, CheckCircle2, Loader2, RotateCcw } from 'lucide-react';
import {
  DISC_STYLES,
  DiscKey,
  QUIZ_RESULT_TIERS,
  SITE_CONFIG,
  TEAM_QUIZ_QUESTIONS,
} from '../data/siteContent';

interface TeamCheckupQuizProps {
  onBookFromQuiz: (quizSummary: string) => void;
}

const WEB3FORMS_ACCESS_KEY = '6f300bd2-6c33-4c25-9d9f-5136f6eb634c';
const DISC_KEYS: DiscKey[] = ['D', 'i', 'S', 'C'];

export const TeamCheckupQuiz: React.FC<TeamCheckupQuizProps> = ({ onBookFromQuiz }) => {
  const [mode, setMode] = useState<'quiz' | 'disc'>('quiz');
  const [answers, setAnswers] = useState<Record<string, 1 | 2 | 3>>({});
  const [selectedDisc, setSelectedDisc] = useState<DiscKey>('S');

  const [breakdownEmail, setBreakdownEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [isSendingBreakdown, setIsSendingBreakdown] = useState(false);
  const [breakdownSent, setBreakdownSent] = useState(false);

  const answeredCount = Object.keys(answers).length;
  const isComplete = answeredCount === TEAM_QUIZ_QUESTIONS.length;

  const totalScore = useMemo(() => {
    return Object.values(answers).reduce((sum, pts) => sum + pts, 0);
  }, [answers]);

  const resultTier = useMemo(() => {
    if (!isComplete) return null;
    if (totalScore <= 8) return QUIZ_RESULT_TIERS.firefighter;
    if (totalScore <= 12) return QUIZ_RESULT_TIERS.builder;
    return QUIZ_RESULT_TIERS.strategic;
  }, [isComplete, totalScore]);

  const handleSelectOption = (questionId: string, points: 1 | 2 | 3) => {
    setAnswers((prev) => ({ ...prev, [questionId]: points }));
    setBreakdownSent(false);
    setEmailError('');
  };

  const handleResetQuiz = () => {
    setAnswers({});
    setBreakdownEmail('');
    setEmailError('');
    setBreakdownSent(false);
  };

  const handleSendBreakdown = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resultTier) return;

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(breakdownEmail.trim())) {
      setEmailError('Please enter a valid email address.');
      return;
    }

    setEmailError('');
    setIsSendingBreakdown(true);

    try {
      const formData = new FormData();
      formData.append('access_key', WEB3FORMS_ACCESS_KEY);
      formData.append(
        'subject',
        `2-Min Team Checkup Result: ${resultTier.title} (${totalScore}/15)`
      );
      formData.append('from_name', `Team Checkup · ${SITE_CONFIG.coachName}`);
      formData.append('email', breakdownEmail.trim());
      formData.append(
        'message',
        `Score: ${totalScore}/15 (${resultTier.title})\nSummary: ${resultTier.summary}\nQuick Win: ${resultTier.quickWin}\nEmail: ${breakdownEmail.trim()}`
      );

      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      });
      const data = (await res.json()) as { success?: boolean };
      if (res.ok && data.success) {
        setBreakdownSent(true);
      } else {
        setEmailError('Could not send right now—please use the booking form below.');
      }
    } catch {
      setEmailError('Network issue while sending—please try again.');
    } finally {
      setIsSendingBreakdown(false);
    }
  };

  const discInfo = DISC_STYLES[selectedDisc];

  return (
    <section id="quiz" className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-[1160px] px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="text-sm font-semibold text-[#B91C1C]">Free 2-Minute Checkup</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#18181B] text-balance sm:text-4xl">
              How well is your team functioning right now?
            </h2>
            <p className="mt-3 text-base text-[#52525B]">
              Five quick questions across effectiveness, communication, and safety. Score out of 15 with an immediate action step.
            </p>
          </div>

          <div
            className="inline-flex rounded-lg bg-[#F4F4F5] p-1 shrink-0"
            role="tablist"
            aria-label="Interactive assessment tools"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'quiz'}
              onClick={() => setMode('quiz')}
              className={`min-h-[40px] rounded-md px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                mode === 'quiz'
                  ? 'bg-white text-[#18181B] shadow-xs'
                  : 'text-[#52525B] hover:text-[#18181B]'
              }`}
            >
              2-Min Checkup
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'disc'}
              onClick={() => setMode('disc')}
              className={`min-h-[40px] rounded-md px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                mode === 'disc'
                  ? 'bg-white text-[#18181B] shadow-xs'
                  : 'text-[#52525B] hover:text-[#18181B]'
              }`}
            >
              DiSC® Styles
            </button>
          </div>
        </div>

        {mode === 'quiz' ? (
          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Questions */}
            <div className="divide-y divide-[#E4E4E7] border-t border-[#E4E4E7] lg:col-span-7">
              {TEAM_QUIZ_QUESTIONS.map((q) => {
                const selectedPts = answers[q.id];
                return (
                  <fieldset key={q.id} className="py-6">
                    <legend className="sr-only">{q.prompt}</legend>
                    <p className="text-xs font-semibold text-[#B91C1C]">
                      {q.number} · {q.dimension}
                    </p>
                    <p className="mt-1.5 font-display text-base font-semibold text-[#18181B] sm:text-lg">
                      {q.prompt}
                    </p>

                    <div className="mt-4 space-y-2">
                      {q.options.map((opt) => {
                        const isSelected = selectedPts === opt.points;
                        return (
                          <button
                            key={opt.points}
                            type="button"
                            aria-pressed={isSelected}
                            onClick={() => handleSelectOption(q.id, opt.points)}
                            className={`flex min-h-[44px] w-full items-center justify-between gap-4 rounded-lg border px-4 py-2.5 text-left text-sm transition-colors ${
                              isSelected
                                ? 'border-[#B91C1C] bg-[#FEF2F2] font-semibold text-[#18181B]'
                                : 'border-[#E4E4E7] bg-white text-[#3F3F46] hover:border-[#FCA5A5] hover:text-[#18181B]'
                            }`}
                          >
                            <span>{opt.label}</span>
                            <span
                              className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                                isSelected
                                  ? 'border-[#B91C1C] bg-[#B91C1C] text-white'
                                  : 'border-[#D4D4D8] bg-white'
                              }`}
                              aria-hidden="true"
                            >
                              {isSelected && <Check className="h-2.5 w-2.5" />}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>
                );
              })}
            </div>

            {/* Sticky Result Panel */}
            <div className="lg:sticky lg:top-24 lg:col-span-5" aria-live="polite">
              <div className="rounded-2xl border border-[#E4E4E7] bg-[#F8FAFC] p-7 sm:p-8">
                <div className="flex items-center justify-between pb-4 border-b border-[#E4E4E7]">
                  <span className="font-mono text-xs font-semibold text-[#52525B] tabular-nums">
                    {answeredCount} / {TEAM_QUIZ_QUESTIONS.length} answered
                  </span>

                  {answeredCount > 0 && (
                    <button
                      type="button"
                      onClick={handleResetQuiz}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#52525B] hover:text-[#18181B]"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Reset</span>
                    </button>
                  )}
                </div>

                {!resultTier ? (
                  <div className="py-8">
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#E4E4E7]">
                      <div
                        className="h-full bg-[#B91C1C] transition-all duration-200"
                        style={{
                          width: `${(answeredCount / TEAM_QUIZ_QUESTIONS.length) * 100}%`,
                        }}
                      />
                    </div>
                    <h3 className="mt-6 font-display text-xl font-bold text-[#18181B]">
                      Your result appears here
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
                      Answer all 5 questions to see your leadership profile and practical quick win.
                    </p>
                  </div>
                ) : (
                  <div className="pt-6 space-y-5">
                    <div>
                      <p className="font-mono text-xs font-semibold text-[#B91C1C] tabular-nums">
                        {totalScore} / 15 · {resultTier.range}
                      </p>
                      <h3 className="mt-1 font-display text-2xl font-bold text-[#18181B]">
                        {resultTier.title}
                      </h3>
                      <p className="mt-2 text-base text-[#3F3F46]">{resultTier.summary}</p>
                    </div>

                    <div className="rounded-xl bg-white border border-[#E4E4E7] p-4">
                      <p className="text-xs font-bold text-[#B91C1C]">Quick Win</p>
                      <p className="mt-1 text-sm font-medium text-[#18181B] leading-relaxed">
                        {resultTier.quickWin}
                      </p>
                    </div>

                    <ul className="space-y-2 text-sm text-[#3F3F46]">
                      {resultTier.improveTips.map((tip) => (
                        <li key={tip} className="flex items-start gap-2">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#B91C1C]" aria-hidden="true" />
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="border-t border-[#E4E4E7] pt-4">
                      {breakdownSent ? (
                        <div className="flex items-center gap-2 rounded-lg bg-[#FEF2F2] p-3 text-sm font-medium text-[#B91C1C]">
                          <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>Sent to {breakdownEmail}.</span>
                        </div>
                      ) : (
                        <form onSubmit={handleSendBreakdown} noValidate className="space-y-2">
                          <label
                            htmlFor="quiz-breakdown-email"
                            className="block text-xs font-semibold text-[#18181B]"
                          >
                            Send me my full breakdown (optional)
                          </label>
                          <div className="flex flex-col gap-2 sm:flex-row">
                            <input
                              id="quiz-breakdown-email"
                              type="email"
                              value={breakdownEmail}
                              onChange={(e) => {
                                setBreakdownEmail(e.target.value);
                                if (emailError) setEmailError('');
                              }}
                              placeholder="you@company.ie"
                              className="min-h-[42px] flex-1 rounded-lg border border-[#D4D4D8] bg-white px-3 py-2 text-sm text-[#18181B] placeholder:text-[#71717A] focus:border-[#B91C1C] focus:outline-none"
                            />
                            <button
                              type="submit"
                              disabled={isSendingBreakdown}
                              className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg border border-[#B91C1C] bg-white px-4 py-2 text-xs font-semibold text-[#B91C1C] hover:bg-[#FEF2F2] transition-colors whitespace-nowrap shrink-0"
                            >
                              {isSendingBreakdown && (
                                <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                              )}
                              <span>Send</span>
                            </button>
                          </div>
                          {emailError && (
                            <p className="text-xs font-medium text-[#B91C1C]">{emailError}</p>
                          )}
                        </form>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        onBookFromQuiz(
                          `15-Min Chemistry Call (Checkup: ${totalScore}/15 — ${resultTier.title})`
                        )
                      }
                      className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#B91C1C] px-5 py-3 text-sm font-semibold text-white hover:bg-[#991B1B] transition-colors"
                    >
                      <span>Book a Free 15-Minute Call</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-10 rounded-2xl border border-[#E4E4E7] bg-[#F8FAFC] p-6 sm:p-8">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {DISC_KEYS.map((k) => {
                const s = DISC_STYLES[k];
                const active = selectedDisc === k;
                return (
                  <button
                    key={k}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedDisc(k)}
                    style={{
                      borderColor: active ? s.color : '#E4E4E7',
                      backgroundColor: active ? s.softBg : '#FFFFFF',
                    }}
                    className="flex flex-col items-start rounded-xl border-2 p-4 text-left transition-colors"
                  >
                    <span className="font-display text-2xl font-bold" style={{ color: s.color }}>
                      {s.key}
                    </span>
                    <span className="mt-1 font-display text-sm font-semibold text-[#18181B]">
                      {s.name}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="text-xs font-semibold text-[#52525B]">{discInfo.paceAndFocus}</p>
                <h3 className="mt-1.5 font-display text-2xl font-bold text-[#18181B]">
                  {discInfo.key} — {discInfo.name}
                </h3>
                <p className="mt-2.5 text-base text-[#52525B]">{discInfo.tagline}</p>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
                <div className="rounded-xl border border-[#E4E4E7] bg-white p-5">
                  <p className="text-sm font-bold text-[#B91C1C]">Working Together</p>
                  <ul className="mt-3 space-y-2 text-sm text-[#18181B]">
                    {discInfo.workBestWith.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#B91C1C]" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-[#E4E4E7] bg-white p-5">
                  <p className="text-sm font-bold text-[#18181B]">Growth Edge</p>
                  <p className="mt-3 text-sm leading-relaxed text-[#52525B]">
                    {discInfo.growthEdge}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
