import { useEffect, useState } from 'react';
import { BookingFooterSection } from './components/BookingFooterSection';
import { CaseStudiesSection } from './components/CaseStudiesSection';
import { FaqSection } from './components/FaqSection';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { OfflineIndicator } from './components/OfflineIndicator';
import { ServicesSection } from './components/ServicesSection';
import { TeamCheckupQuiz } from './components/TeamCheckupQuiz';
import { TrustBar } from './components/TrustBar';

export default function App() {
  const [prefilledTopic, setPrefilledTopic] = useState('15-Min Chemistry Call');
  const [largeText, setLargeText] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('a11y-large-text', largeText);
  }, [largeText]);

  const scrollToSection = (id: string, focusInputId?: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    if (focusInputId) {
      setTimeout(() => {
        document.getElementById(focusInputId)?.focus({ preventScroll: true });
      }, 450);
    }
  };

  const handleBookClick = (topic?: string) => {
    if (topic) {
      setPrefilledTopic(topic);
    }
    scrollToSection('contact', 'booking-name');
  };

  return (
    <div className="min-h-screen bg-white text-[#18181B]">
      <Header onBookClick={() => handleBookClick('15-Min Chemistry Call')} />

      <main id="main-content">
        <Hero
          onBookClick={() => handleBookClick('15-Min Chemistry Call')}
          onQuizClick={() => scrollToSection('quiz')}
        />
        <TrustBar />
        <TeamCheckupQuiz onBookFromQuiz={(summary) => handleBookClick(summary)} />
        <CaseStudiesSection />
        <ServicesSection onSelectService={(service) => handleBookClick(service)} />
        <FaqSection />
      </main>

      <BookingFooterSection
        prefilledTopic={prefilledTopic}
        largeText={largeText}
        onToggleLargeText={() => setLargeText((prev) => !prev)}
      />

      <OfflineIndicator />
    </div>
  );
}
