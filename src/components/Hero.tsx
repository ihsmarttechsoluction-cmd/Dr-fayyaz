import React from 'react';
import { Calendar, MessageSquare, Phone, ShieldCheck, Award, MapPin, Clock, ArrowRight } from 'lucide-react';
import { Language, ThemeConfig } from '../types';
import { hospitalLocations } from '../data/clinicData';

interface HeroProps {
  config: ThemeConfig;
  lang: Language;
  onOpenBooking: (hospitalId?: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ config, lang, onOpenBooking }) => {
  const isUrdu = lang === 'ur';

  // Get current day of week (0=Sun, 1=Mon, etc.)
  const today = new Date().getDay();

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-900 via-slate-900 to-slate-800 text-white pt-14 pb-16 lg:pt-20 lg:pb-24">
      {/* Background medical subtle grid lines */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Main Hero Column */}
          <div className={`lg:col-span-7 space-y-6 ${isUrdu ? 'text-right' : ''}`}>
            {/* Zero-Pill Unboxed Metadata Header */}
            <div className={`flex flex-wrap items-center gap-2 text-xs font-semibold text-teal-400 tracking-wide uppercase ${isUrdu ? 'justify-end font-urdu text-sm' : ''}`}>
              <span>MBBS</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span>FCPS (Urology)</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span>{isUrdu ? 'ماہر اینڈو یورولوجی و لیزر سرجری' : 'Endourology & Minimally Invasive Specialist'}</span>
            </div>

            {/* Headline */}
            <h1
              className={`text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight ${
                isUrdu ? 'font-urdu leading-normal' : 'font-display'
              }`}
              style={{ textWrap: 'balance' }}
            >
              {isUrdu ? config.doctorNameUr : config.doctorNameEn}
            </h1>

            {/* Sub-headline / Medical Scope */}
            <p className={`text-xl font-medium text-teal-200 ${isUrdu ? 'font-urdu text-2xl' : ''}`}>
              {isUrdu
                ? 'کنسلٹنٹ یورولوجسٹ، اینڈرو لوجسٹ و میل فرٹیلٹی سپیشلسٹ لاہور'
                : 'Consultant Urologist, Andrologist & Laser Surgeon in Lahore'}
            </p>

            <p className={`text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl ${isUrdu ? 'font-urdu text-lg' : ''}`}>
              {isUrdu
                ? 'گردے اور مثانے کی پتھری کا بغیر کٹ کے جدید لیزر آپریشن (RIRS, Mini-PCNL)، پروسٹیٹ غدود کی دوربینی سرجری، اور مردانہ بانجھ پن کے علاج کے لیے مستند و قابل اعتماد معالج۔'
                : 'Painless laser treatment for kidney & ureteric stones (RIRS & Mini-PCNL), advanced prostate surgery (bipolar TURP), and confidential male reproductive healthcare across Lahore’s leading hospitals.'}
            </p>

            {/* Quick trust metrics row */}
            <div className={`pt-2 pb-2 grid grid-cols-3 gap-4 border-y border-slate-800/80 ${isUrdu ? 'text-right' : ''}`}>
              <div>
                <div className="text-2xl font-bold text-white tabular-nums">15+</div>
                <div className={`text-xs text-slate-400 ${isUrdu ? 'font-urdu text-sm' : ''}`}>
                  {isUrdu ? 'سالہ کلینیکل تجربہ' : 'Years Clinical Care'}
                </div>
              </div>
              <div>
                <div className="text-2xl font-bold text-teal-300 tabular-nums">3</div>
                <div className={`text-xs text-slate-400 ${isUrdu ? 'font-urdu text-sm' : ''}`}>
                  {isUrdu ? 'لاہور کے معروف ہسپتال' : 'Lahore Hospital Clinics'}
                </div>
              </div>
              <div>
                <div className="text-2xl font-bold text-emerald-400 tabular-nums">100%</div>
                <div className={`text-xs text-slate-400 ${isUrdu ? 'font-urdu text-sm' : ''}`}>
                  {isUrdu ? 'مستند و مصدقہ ڈگریاں' : 'Verified Qualifications'}
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div className={`flex flex-wrap items-center gap-3 pt-3 ${isUrdu ? 'justify-end' : ''}`}>
              <button
                onClick={() => onOpenBooking()}
                className="flex items-center gap-2 px-6 py-3.5 bg-teal-500 hover:bg-teal-400 text-slate-950 font-semibold text-sm rounded-lg shadow-lg hover:shadow-teal-500/25 transition-all whitespace-nowrap shrink-0"
              >
                <Calendar className="w-4 h-4 text-slate-950" />
                <span>{isUrdu ? 'معائنے کے لیے وقت بک کریں' : 'Book Clinic Appointment'}</span>
              </button>

              <a
                href={`https://wa.me/${config.whatsapp.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
                  'Assalam-o-Alaikum Dr. Muhammad Fayyaz Clinic, I would like to inquire about a clinic appointment.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-sm rounded-lg shadow transition-colors whitespace-nowrap shrink-0"
              >
                <MessageSquare className="w-4 h-4" />
                <span>{isUrdu ? 'واٹس ایپ پر رابطہ' : 'WhatsApp Us Directly'}</span>
              </a>

              <a
                href={`tel:${config.phone.replace(/[^0-9+]/g, '')}`}
                className="flex items-center gap-2 px-4 py-3.5 text-slate-300 hover:text-white hover:bg-slate-800/60 rounded-lg transition-colors text-sm font-medium whitespace-nowrap shrink-0"
              >
                <Phone className="w-4 h-4 text-teal-400" />
                <span className="tabular-nums">{config.phone}</span>
              </a>
            </div>
          </div>

          {/* Right Card: Doctor Profile & Quick Consultation card */}
          <div className="lg:col-span-5">
            <div className="bg-slate-800/90 backdrop-blur border border-slate-700 rounded-2xl p-6 sm:p-8 shadow-2xl space-y-6">
              {/* Doctor Header Badge */}
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-tr from-teal-600 to-sky-500 flex items-center justify-center text-white shrink-0 shadow-md">
                  <Award className="w-9 h-9" />
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-teal-300 mb-0.5">
                    {isUrdu ? 'پاکستان میڈیکل کمیشن رجسٹرڈ' : 'PMC / PMDC Registered Urologist'}
                  </div>
                  <h3 className="text-lg font-bold text-white">
                    {isUrdu ? config.doctorNameUr : config.doctorNameEn}
                  </h3>
                  <div className="text-xs text-slate-400">
                    FCPS Urology (College of Physicians & Surgeons Pakistan)
                  </div>
                </div>
              </div>

              {/* Verified Clinical Scope */}
              <div className="space-y-2.5 text-xs text-slate-300">
                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                  <span>
                    <strong>{isUrdu ? 'جدید لیزر ٹیکنالوجی:' : 'Laser Lithotripsy (RIRS):'}</strong>{' '}
                    {isUrdu
                      ? 'بغیر چیرا گردے کی پتھری کا اخراج'
                      : 'Keyhole & incisionless kidney stone treatment'}
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                  <span>
                    <strong>{isUrdu ? 'بائی پولر ٹی یو آر پی:' : 'Bipolar TURP:'}</strong>{' '}
                    {isUrdu
                      ? 'پروسٹیٹ غدود کا خون بہنے کے خطرے کے بغیر آپریشن'
                      : 'Safe endoscopic surgery for enlarged prostate (BPH)'}
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                  <span>
                    <strong>{isUrdu ? 'مائیکرو سرجری برائے فرٹیلٹی:' : 'Microsurgery & Andrology:'}</strong>{' '}
                    {isUrdu
                      ? 'مردانہ کمزوری و ویریکوسیل کا سائنسی علاج'
                      : 'Varicocelectomy & advanced male fertility evaluation'}
                  </span>
                </div>
              </div>

              {/* Hospital Quick Status Box */}
              <div className="pt-4 border-t border-slate-700/80 space-y-3">
                <div className="text-xs font-semibold text-slate-300 flex items-center justify-between">
                  <span>{isUrdu ? 'آج کے ہسپتال اوقات' : "Today's Clinic Status"}</span>
                  <span className="text-[11px] text-teal-400 font-normal">
                    {new Intl.DateTimeFormat('en-US', { weekday: 'long' }).format(new Date())}
                  </span>
                </div>

                <div className="space-y-2">
                  {hospitalLocations.map((hosp) => {
                    const isOpenToday = hosp.days.includes(today);
                    return (
                      <div
                        key={hosp.id}
                        className={`p-3 rounded-lg flex items-center justify-between text-xs transition-colors ${
                          isOpenToday
                            ? 'bg-teal-950/60 border border-teal-500/40 text-teal-100'
                            : 'bg-slate-900/60 border border-slate-800 text-slate-400'
                        }`}
                      >
                        <div className="space-y-0.5">
                          <div className="font-semibold text-white flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5 text-teal-400 shrink-0" />
                            <span>{isUrdu ? hosp.nameUr : hosp.nameEn}</span>
                          </div>
                          <div className="text-[11px] text-slate-300">
                            {isUrdu ? hosp.timeRangeUr : hosp.timeRangeEn}
                          </div>
                        </div>

                        <div>
                          {isOpenToday ? (
                            <span className="inline-flex items-center text-[10px] font-semibold text-emerald-300 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-700/60">
                              {isUrdu ? 'آج کھلی ہے' : 'Open Today'}
                            </span>
                          ) : (
                            <span className="text-[10px] text-slate-500">
                              {isUrdu ? 'مقررہ دن پر' : 'Scheduled Days'}
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <button
                  onClick={() => onOpenBooking()}
                  className="w-full mt-2 py-2.5 bg-slate-700 hover:bg-slate-600 text-white font-medium text-xs rounded-lg flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>{isUrdu ? 'ہسپتال کا انتخاب کریں اور وقت لیں' : 'Select Hospital & Check Slots'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
