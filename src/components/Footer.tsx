import React from 'react';
import { Phone, Mail, MessageSquare, MapPin, ShieldAlert, Heart } from 'lucide-react';
import { Language, ThemeConfig } from '../types';

interface FooterProps {
  config: ThemeConfig;
  lang: Language;
  onOpenBooking: () => void;
  onOpenGuide: () => void;
  onOpenCustomizer: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  config,
  lang,
  onOpenBooking,
  onOpenGuide,
  onOpenCustomizer,
}) => {
  const isUrdu = lang === 'ur';

  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-800 text-xs">
          {/* Column 1: Physician identity */}
          <div className="space-y-4">
            <h3 className={`text-base font-bold text-white ${isUrdu ? 'font-urdu text-lg' : ''}`}>
              {isUrdu ? config.doctorNameUr : config.doctorNameEn}
            </h3>
            <p className="text-slate-400 leading-relaxed">
              {isUrdu
                ? 'کنسلٹنٹ یورولوجسٹ، اینڈرو لوجسٹ و لیزر سرجن لاہور۔ گردے اور مثانے کی پتھری، پروسٹیٹ غدود، اور مردانہ بانجھ پن کے علاج میں خاص مہارت۔'
                : 'Consultant Urologist & Andrologist in Lahore. Specialist in laser stone clearance (RIRS, Mini-PCNL), bipolar prostate surgery, and microsurgical male fertility care.'}
            </p>
            <div className="space-y-2 pt-1 text-slate-400">
              <a
                href={`tel:${config.phone.replace(/[^0-9+]/g, '')}`}
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-teal-400 shrink-0" />
                <span className="tabular-nums">{config.phone}</span>
              </a>
              <a
                href={`https://wa.me/${config.whatsapp.replace(/[^0-9]/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>WhatsApp: {config.phone}</span>
              </a>
              <a
                href={`mailto:${config.email}`}
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                <span className="truncate">{config.email}</span>
              </a>
            </div>
          </div>

          {/* Column 2: Hospital Clinics & Hours */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-teal-400">
              {isUrdu ? 'ہسپتال کے اوقات' : 'Hospital Branches'}
            </h4>
            <div className="space-y-3 text-slate-400">
              <div>
                <strong className="text-slate-200 block">Iqra Medical Complex:</strong>
                <span>Mon to Sat: 7:00 PM – 9:00 PM</span>
                <span className="text-[11px] text-slate-500 block">Johar Town / Jail Rd, Lahore</span>
              </div>
              <div>
                <strong className="text-slate-200 block">Farooq Hospital, DHA:</strong>
                <span>Tue & Thu: 4:00 PM – 6:00 PM</span>
                <span className="text-[11px] text-slate-500 block">Phase 3, DHA, Lahore</span>
              </div>
              <div>
                <strong className="text-slate-200 block">Farooq Hospital, Iqbal Town:</strong>
                <span>Mon, Wed & Sat: 4:00 PM – 6:00 PM</span>
                <span className="text-[11px] text-slate-500 block">Asim Block, Iqbal Town, Lahore</span>
              </div>
            </div>
          </div>

          {/* Column 3: Quick Navigation & WP Tools */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-teal-400">
              {isUrdu ? 'روابط و رہنمائی' : 'Quick Navigation'}
            </h4>
            <ul className="space-y-2 text-slate-400">
              <li>
                <a href="#schedule" className="hover:text-white transition-colors">
                  Clinic Schedule & Matrix
                </a>
              </li>
              <li>
                <a href="#treatments" className="hover:text-white transition-colors">
                  Laser Lithotripsy & RIRS
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  Physician Credentials (MBBS, FCPS)
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-white transition-colors">
                  Patient Reviews & FAQ
                </a>
              </li>
              <li className="pt-2 border-t border-slate-800">
                <button
                  onClick={onOpenGuide}
                  className="text-sky-400 hover:text-sky-300 font-medium flex items-center gap-1"
                >
                  WordPress Setup Guide (Setup & Launch)
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenCustomizer}
                  className="text-teal-400 hover:text-teal-300 font-medium flex items-center gap-1"
                >
                  Theme Customizer Settings
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Medical Disclaimer & Privacy Note */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-rose-400 flex items-center gap-1">
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>{isUrdu ? 'طبی انتباہ' : 'Clinical Disclaimer'}</span>
            </h4>
            <p className="text-slate-400 leading-relaxed text-[11px]">
              {isUrdu
                ? 'ویب سائٹ کے فارم سے بھیجی جانے والی معلومات صرف اپوائنٹمنٹ کی درخواست ہیں۔ کلینک کی تصدیق کے بغیر اسے حتمی وقت نہ سمجھیں۔ ہنگامی حالت میں فوری ہسپتال ایمرجنسی سے رجوع کریں۔'
                : 'Appointment submissions are requests only; consultation is confirmed upon contact by our coordinator. Medical content provided here is educational and does not substitute a clinical examination. In urological emergencies, report to hospital ER immediately.'}
            </p>
            <div className="p-2.5 rounded bg-slate-900 border border-slate-800 text-[11px] text-slate-400">
              <strong>Data Privacy:</strong> Patients should not submit detailed diagnostic reports through this portal.
            </div>
          </div>
        </div>

        {/* Bottom copyright & attribution */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            &copy; {new Date().getFullYear()} {config.doctorNameEn} Urology Practice. All rights reserved. Lahore, Pakistan.
          </div>
          <div className="flex items-center gap-4">
            <span className="text-slate-600">Built for WordPress 6.x</span>
            <span>·</span>
            <button onClick={onOpenGuide} className="hover:text-slate-300 transition-colors">
              Documentation
            </button>
            <span>·</span>
            <button onClick={onOpenCustomizer} className="hover:text-slate-300 transition-colors">
              Customizer
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
