import React from 'react';
import { Award, ShieldCheck, CheckCircle2, FileText, HeartPulse, Stethoscope, Building2 } from 'lucide-react';
import { Language, ThemeConfig } from '../types';

interface AboutSectionProps {
  config: ThemeConfig;
  lang: Language;
  onOpenBooking: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ config, lang, onOpenBooking }) => {
  const isUrdu = lang === 'ur';

  return (
    <section id="about" className="py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Visual Credential Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm space-y-6">
              <div className="w-16 h-16 rounded-2xl bg-teal-800 text-white flex items-center justify-center shadow-md">
                <Stethoscope className="w-8 h-8 text-teal-200" />
              </div>

              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-teal-800 mb-1">
                  {isUrdu ? 'کنسلٹنٹ پروفائل' : 'Consultant Profile'}
                </div>
                <h3 className={`text-2xl font-bold text-slate-900 ${isUrdu ? 'font-urdu' : ''}`}>
                  {isUrdu ? config.doctorNameUr : config.doctorNameEn}
                </h3>
                <p className="text-sm font-medium text-slate-600 mt-1">
                  MBBS, FCPS (Urology)
                </p>
                <p className="text-xs text-slate-500 mt-0.5">
                  PMC / PMDC Verified Specialist Urologist
                </p>
              </div>

              {/* Verified Qualifications List */}
              <div className="space-y-3 pt-4 border-t border-slate-100 text-xs text-slate-700">
                <div className="flex items-start gap-3">
                  <Award className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-900">FCPS (Urology):</strong> Fellowship of College of Physicians and Surgeons Pakistan.
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Award className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-900">MBBS:</strong> Recognized medical degree from a leading premier medical institution.
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Award className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-900">Advanced Endourology Training:</strong> Hands-on specialization in Holmium Laser Lithotripsy, RIRS, and Mini-PCNL.
                  </div>
                </div>
              </div>

              {/* Affiliated Teaching Hospitals */}
              <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 space-y-2">
                <div className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                  <Building2 className="w-4 h-4 text-teal-700" />
                  <span>{isUrdu ? 'ہسپتال وابستگی' : 'Hospital Appointments'}</span>
                </div>
                <ul className="text-xs text-slate-600 space-y-1">
                  <li>• Iqra Medical Complex (Johar Town / Jail Road)</li>
                  <li>• Farooq Hospital (DHA Phase 3)</li>
                  <li>• Farooq Hospital (Allama Iqbal Town)</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative & Clinical Philosophy */}
          <div className={`lg:col-span-7 space-y-6 ${isUrdu ? 'text-right' : ''}`}>
            <div className="text-xs font-semibold text-teal-800 uppercase tracking-wider">
              {isUrdu ? 'ڈاکٹر صاحب کا تعارف و طریقہ علاج' : 'Physician Background & Ethics'}
            </div>

            <h2
              className={`text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight leading-snug ${
                isUrdu ? 'font-urdu text-4xl' : 'font-display'
              }`}
            >
              {isUrdu
                ? 'دیانت دارانہ تشخیص اور جدید ترین طبی نگہداشت'
                : 'Evidence-Based Urology Driven by Patient Well-being'}
            </h2>

            <p className={`text-base text-slate-600 leading-relaxed ${isUrdu ? 'font-urdu text-lg' : ''}`}>
              {isUrdu
                ? 'ڈاکٹر محمد فیاض گزشتہ 15 سال سے زائد عرصے سے لاہور میں امراض گردہ و مثانہ اور مردانہ بانجھ پن کے علاج میں اپنی خدمات سرانجام دے رہے ہیں۔ ان کا بنیادی اصول مریض کو بیماری کی نوعیت سے مکمل آگاہ کرنا اور غیر ضروری ادویات یا ٹیسٹوں سے پرہیز کرتے ہوئے جدید ترین سائنسی طریقے سے علاج تجویز کرنا ہے۔'
                : 'Dr. Muhammad Fayyaz has dedicated over 15 years to treating complex urologic and andrologic conditions in Lahore. His clinical approach centers on transparent patient counseling, accurate diagnostics without unnecessary testing, and employing minimally invasive methods to minimize surgical downtime.'}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 bg-white rounded-xl border border-slate-200 space-y-1.5">
                <div className="flex items-center gap-2 font-semibold text-sm text-slate-900">
                  <ShieldCheck className="w-4 h-4 text-teal-700" />
                  <span>{isUrdu ? 'مکمل رازداری' : 'Strict Confidentiality'}</span>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {isUrdu
                    ? 'مردانہ بانجھ پن اور جنسی صحت سے متعلق تمام معائنے اور گفتگو مکمل طور پر خفیہ رکھی جاتی ہے۔'
                    : 'All discussions and consultations regarding male fertility and sexual health are held in strict clinical confidentiality.'}
                </p>
              </div>

              <div className="p-4 bg-white rounded-xl border border-slate-200 space-y-1.5">
                <div className="flex items-center gap-2 font-semibold text-sm text-slate-900">
                  <HeartPulse className="w-4 h-4 text-teal-700" />
                  <span>{isUrdu ? 'بغیر کٹ کے آپریشن' : 'Minimally Invasive First'}</span>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {isUrdu
                    ? 'گردے کی پتھری کے لیے اوپن سرجری کے بجائے قدرتی راستے سے لیزر (RIRS) کو ترجیح دی جاتی ہے۔'
                    : 'Whenever possible, laser and endoscopic approaches are prioritized over open surgery for faster, safer recovery.'}
                </p>
              </div>
            </div>

            <div className={`pt-4 flex flex-wrap items-center gap-4 ${isUrdu ? 'justify-end' : ''}`}>
              <button
                onClick={onOpenBooking}
                className="px-6 py-3 bg-teal-800 hover:bg-teal-900 text-white font-semibold text-xs rounded-lg transition-colors shadow-sm"
              >
                {isUrdu ? 'معائنے کے لیے رابطہ کریں' : 'Schedule Clinical Consultation'}
              </button>

              <div className="text-xs text-slate-500">
                {isUrdu
                  ? 'او پی ڈی فیس: 2,500 تا 3,000 روپے'
                  : 'OPD Consultation Fee: PKR 2,500 – 3,000'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
