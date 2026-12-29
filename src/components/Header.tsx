import React, { useState } from 'react';
import { Phone, Calendar, Globe, Menu, X } from 'lucide-react';
import { Language, ThemeConfig } from '../types';

interface HeaderProps {
  config: ThemeConfig;
  lang: Language;
  onToggleLang: () => void;
  onOpenBooking: (hospitalId?: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  config,
  lang,
  onToggleLang,
  onOpenBooking,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isUrdu = lang === 'ur';

  const navLinks = [
    { href: '#schedule', labelEn: 'Clinic Schedule', labelUr: 'اوقات و ہسپتال' },
    { href: '#treatments', labelEn: 'Treatments', labelUr: 'علاج و سرجری' },
    { href: '#about', labelEn: 'About Doctor', labelUr: 'تعارف' },
    { href: '#reviews', labelEn: 'Reviews', labelUr: 'مریضوں کی رائے' },
    { href: '#faq', labelEn: 'FAQ', labelUr: 'عام سوالات' },
  ];

  return (
    <header className="sticky top-[31px] z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark (Single text element) */}
        <a
          href="#"
          className={`text-xl font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 hover:text-teal-800 transition-colors ${
            isUrdu ? 'font-urdu text-2xl' : 'font-display'
          }`}
        >
          {isUrdu ? config.doctorNameUr : config.doctorNameEn}
        </a>

        {/* Zone 2: 4–5 single-line nav links */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-600">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`hover:text-teal-800 hover:underline underline-offset-4 decoration-teal-600 transition-colors whitespace-nowrap shrink-0 ${
                isUrdu ? 'font-urdu text-base' : ''
              }`}
            >
              {isUrdu ? link.labelUr : link.labelEn}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 Primary Action + Language Selector */}
        <div className="flex items-center gap-3 shrink-0">
          {/* Language Toggle */}
          <button
            onClick={onToggleLang}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0"
            aria-label="Toggle language between English and Urdu"
            title="English / اردو"
          >
            <Globe className="w-3.5 h-3.5 text-teal-700" />
            <span className={isUrdu ? 'font-sans' : 'font-urdu'}>
              {isUrdu ? 'English' : 'اردو'}
            </span>
          </button>

          {/* Quick Phone Call (Desktop only) */}
          <a
            href={`tel:${config.phone.replace(/[^0-9+]/g, '')}`}
            className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-teal-800 transition-colors whitespace-nowrap shrink-0"
            title={`Call clinic: ${config.phone}`}
          >
            <Phone className="w-3.5 h-3.5 text-teal-600" />
            <span>{config.phone}</span>
          </a>

          {/* Primary CTA */}
          <button
            onClick={() => onOpenBooking()}
            className="px-4 py-2 text-xs font-semibold text-white bg-teal-800 hover:bg-teal-900 rounded-lg shadow-sm transition-all hover:shadow whitespace-nowrap shrink-0"
          >
            {isUrdu ? 'وقت لیں' : 'Book Appointment'}
          </button>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg"
            aria-label="Open menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drop-down */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-5 space-y-3 shadow-lg">
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-teal-800 rounded-md ${
                  isUrdu ? 'font-urdu text-right text-base' : ''
                }`}
              >
                {isUrdu ? link.labelUr : link.labelEn}
              </a>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
            <a
              href={`tel:${config.phone.replace(/[^0-9+]/g, '')}`}
              className="flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-teal-900 bg-teal-50 hover:bg-teal-100 rounded-lg"
            >
              <Phone className="w-4 h-4 text-teal-700" />
              <span>{config.phone}</span>
            </a>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-teal-800 hover:bg-teal-900 rounded-lg"
            >
              <Calendar className="w-4 h-4" />
              <span>{isUrdu ? 'کلینک اپوائنٹمنٹ بک کریں' : 'Book Clinic Appointment'}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
