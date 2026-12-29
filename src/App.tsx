import React, { useState } from 'react';
import { initialThemeConfig } from './data/clinicData';
import { ThemeConfig, Language } from './types';
import { WordPressAdminBar } from './components/WordPressAdminBar';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ClinicSchedule } from './components/ClinicSchedule';
import { ServicesSection } from './components/ServicesSection';
import { AboutSection } from './components/AboutSection';
import { TestimonialsFAQ } from './components/TestimonialsFAQ';
import { Footer } from './components/Footer';
import { AppointmentModal } from './components/AppointmentModal';
import { ThemeCustomizerModal } from './components/ThemeCustomizerModal';
import { WordPressSetupGuideModal } from './components/WordPressSetupGuideModal';
import { MessageSquare, Calendar } from 'lucide-react';

export default function App() {
  const [config, setConfig] = useState<ThemeConfig>(initialThemeConfig);
  const [lang, setLang] = useState<Language>('en');

  // Modals state
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isCustomizerOpen, setIsCustomizerOpen] = useState(false);
  const [isGuideOpen, setIsGuideOpen] = useState(false);

  // Booking selections
  const [preselectedHospitalId, setPreselectedHospitalId] = useState<string | undefined>(undefined);
  const [preselectedTreatment, setPreselectedTreatment] = useState<string | undefined>(undefined);

  const toggleLanguage = () => {
    setLang((prev) => (prev === 'en' ? 'ur' : 'en'));
  };

  const handleOpenBooking = (hospitalId?: string) => {
    setPreselectedHospitalId(hospitalId);
    setPreselectedTreatment(undefined);
    setIsBookingOpen(true);
  };

  const handleSelectTreatmentForBooking = (treatmentTitle: string) => {
    setPreselectedTreatment(treatmentTitle);
    setIsBookingOpen(true);
  };

  return (
    <div className={`min-h-screen bg-slate-50 text-slate-800 ${lang === 'ur' ? 'font-urdu' : 'font-sans'}`}>
      {/* 1. WordPress Admin Preview Bar */}
      <WordPressAdminBar
        config={config}
        onOpenCustomizer={() => setIsCustomizerOpen(true)}
        onOpenGuide={() => setIsGuideOpen(true)}
        isCustomizerOpen={isCustomizerOpen}
      />

      {/* 2. Top Bar Navigation (Design constitution compliant) */}
      <Header
        config={config}
        lang={lang}
        onToggleLang={toggleLanguage}
        onOpenBooking={() => handleOpenBooking()}
      />

      <main>
        {/* 3. Hero Section with Credentials, Quick Stats & Today's Schedule */}
        <Hero
          config={config}
          lang={lang}
          onOpenBooking={() => handleOpenBooking()}
        />

        {/* 4. Multi-Hospital Clinic Schedule (Iqra Medical, Farooq DHA, Farooq Iqbal Town) */}
        <ClinicSchedule
          config={config}
          lang={lang}
          onSelectHospitalForBooking={(hospitalId) => handleOpenBooking(hospitalId)}
        />

        {/* 5. Clinical Treatments (Laser, Prostate, Andrology, Laparoscopic) */}
        <ServicesSection
          lang={lang}
          onSelectTreatmentForBooking={handleSelectTreatmentForBooking}
        />

        {/* 6. Physician Profile & Verified Qualifications (MBBS, FCPS) */}
        <AboutSection
          config={config}
          lang={lang}
          onOpenBooking={() => handleOpenBooking()}
        />

        {/* 7. Patient Reviews (Explicitly with consent) & Frequently Asked Questions */}
        <TestimonialsFAQ config={config} lang={lang} />
      </main>

      {/* 8. Quiet Footer */}
      <Footer
        config={config}
        lang={lang}
        onOpenBooking={() => handleOpenBooking()}
        onOpenGuide={() => setIsGuideOpen(true)}
        onOpenCustomizer={() => setIsCustomizerOpen(true)}
      />

      {/* Floating Fast Action Pill for Mobile & Desktop (WhatsApp & Booking) */}
      <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-2.5 items-end">
        <a
          href={`https://wa.me/${config.whatsapp.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
            'Assalam-o-Alaikum Dr. Muhammad Fayyaz Clinic, I would like to book a consultation.'
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded-full shadow-lg hover:shadow-xl transition-all"
          title="Direct WhatsApp"
        >
          <MessageSquare className="w-4 h-4" />
          <span className="hidden sm:inline">WhatsApp Dr. Fayyaz</span>
        </a>

        <button
          onClick={() => handleOpenBooking()}
          className="flex items-center gap-2 px-4 py-2.5 bg-teal-800 hover:bg-teal-700 text-white text-xs font-semibold rounded-full shadow-lg hover:shadow-xl transition-all"
          title="Book Appointment"
        >
          <Calendar className="w-4 h-4" />
          <span>Book Appointment</span>
        </button>
      </div>

      {/* Appointment Request Modal */}
      <AppointmentModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        config={config}
        lang={lang}
        preselectedHospitalId={preselectedHospitalId}
        preselectedTreatment={preselectedTreatment}
      />

      {/* WordPress Theme Customizer Modal */}
      <ThemeCustomizerModal
        isOpen={isCustomizerOpen}
        onClose={() => setIsCustomizerOpen(false)}
        config={config}
        onUpdateConfig={(newConfig) => setConfig(newConfig)}
      />

      {/* WordPress Setup & Launch Guide Modal */}
      <WordPressSetupGuideModal
        isOpen={isGuideOpen}
        onClose={() => setIsGuideOpen(false)}
        config={config}
      />
    </div>
  );
}
