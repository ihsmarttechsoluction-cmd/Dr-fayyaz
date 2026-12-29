import React, { useState } from 'react';
import { MapPin, Clock, Calendar, Navigation, Phone, MessageSquare, Check, AlertCircle, ShieldAlert } from 'lucide-react';
import { HospitalLocation, Language, ThemeConfig } from '../types';
import { hospitalLocations } from '../data/clinicData';

interface ClinicScheduleProps {
  config: ThemeConfig;
  lang: Language;
  onSelectHospitalForBooking: (hospitalId: string) => void;
}

export const ClinicSchedule: React.FC<ClinicScheduleProps> = ({
  config,
  lang,
  onSelectHospitalForBooking,
}) => {
  const [selectedHospitalId, setSelectedHospitalId] = useState<string>('iqra-medical');
  const isUrdu = lang === 'ur';

  const selectedHospital =
    hospitalLocations.find((h) => h.id === selectedHospitalId) || hospitalLocations[0];

  const currentDayIndex = new Date().getDay(); // 0 = Sun, 1 = Mon ... 6 = Sat
  const dayNamesEn = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const dayNamesUr = ['اتوار', 'پیر', 'منگل', 'بدھ', 'جمعرات', 'جمعہ', 'ہفتہ'];

  return (
    <section id="schedule" className="py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="text-xs font-semibold text-teal-800 uppercase tracking-wider mb-2">
            {isUrdu ? 'لاہور میں کلینک شیڈول' : 'Lahore Practice Locations & Hours'}
          </div>
          <h2
            className={`text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight mb-4 ${
              isUrdu ? 'font-urdu text-4xl' : 'font-display'
            }`}
          >
            {isUrdu ? 'ہسپتال کے اوقات اور کلینک شیڈول' : 'Clinic Schedule & Hospital Branches'}
          </h2>
          <p className={`text-slate-600 text-base leading-relaxed ${isUrdu ? 'font-urdu text-lg' : ''}`}>
            {isUrdu
              ? 'ڈاکٹر محمد فیاض لاہور کے تین معروف ہسپتالوں میں مریضوں کا معائنہ فرماتے ہیں۔ اپنی سہولت کے مطابق قریبی ہسپتال کا انتخاب کریں۔'
              : 'Dr. Muhammad Fayyaz conducts daily and specialized evening consultations across three premier tertiary hospitals in Lahore. Please review the branch hours below before scheduling.'}
          </p>
        </div>

        {/* Hospital Selector Buttons (Interactive Segmented Control as per guidelines) */}
        <div className="flex flex-wrap gap-2.5 p-1.5 bg-slate-200/80 rounded-xl mb-8 max-w-3xl">
          {hospitalLocations.map((hosp) => {
            const isSelected = hosp.id === selectedHospitalId;
            const isOpenToday = hosp.days.includes(currentDayIndex);

            return (
              <button
                key={hosp.id}
                onClick={() => setSelectedHospitalId(hosp.id)}
                className={`flex-1 min-w-[200px] text-left px-4 py-3 rounded-lg transition-all ${
                  isSelected
                    ? 'bg-white text-slate-900 shadow-sm border border-slate-200/60 font-semibold'
                    : 'text-slate-700 hover:text-slate-900 hover:bg-slate-200/50 font-medium'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`text-sm ${isUrdu ? 'font-urdu' : ''}`}>
                    {isUrdu ? hosp.nameUr : hosp.nameEn}
                  </span>
                  {isOpenToday && (
                    <span className="text-[10px] font-semibold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                      {isUrdu ? 'آج' : 'Today'}
                    </span>
                  )}
                </div>
                <div className="text-xs text-slate-500 font-normal mt-0.5 truncate">
                  {isUrdu ? hosp.scheduleUr : hosp.timeRangeEn}
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Hospital Detailed Card */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* Left Column: Schedule, Days & Booking */}
          <div className="lg:col-span-7 p-6 sm:p-10 space-y-6">
            <div>
              <div className="flex items-center gap-2 text-xs text-teal-800 font-semibold uppercase tracking-wider mb-1">
                <MapPin className="w-3.5 h-3.5" />
                <span>{isUrdu ? selectedHospital.areaUr : selectedHospital.areaEn}</span>
              </div>
              <h3 className={`text-2xl font-bold text-slate-900 mb-2 ${isUrdu ? 'font-urdu' : ''}`}>
                {isUrdu ? selectedHospital.nameUr : selectedHospital.nameEn}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {isUrdu ? selectedHospital.addressUr : selectedHospital.addressEn}
              </p>
            </div>

            {/* Time highlight box */}
            <div className="bg-teal-50/70 border border-teal-100 rounded-xl p-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-teal-900 uppercase tracking-wide flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-teal-700" />
                  <span>{isUrdu ? 'مقررہ اوقات' : 'Consultation Timings'}</span>
                </span>
                <span className="text-xs font-semibold text-slate-600 tabular-nums">
                  {isUrdu ? selectedHospital.feeUr : `Est. Fee: ${selectedHospital.feeEn}`}
                </span>
              </div>
              <div className={`text-xl font-bold text-teal-950 ${isUrdu ? 'font-urdu text-2xl' : ''}`}>
                {isUrdu ? selectedHospital.scheduleUr : selectedHospital.scheduleEn}
              </div>
            </div>

            {/* Weekly Days Breakdown */}
            <div>
              <div className="text-xs font-semibold text-slate-700 uppercase tracking-wider mb-3">
                {isUrdu ? 'ہفتہ وار شیڈول کے دن' : 'Weekly Availability Matrix'}
              </div>
              <div className="grid grid-cols-7 gap-1.5 text-center">
                {dayNamesEn.map((dayName, idx) => {
                  const isActive = selectedHospital.days.includes(idx);
                  const isCurrentDay = currentDayIndex === idx;

                  return (
                    <div
                      key={dayName}
                      className={`p-2 rounded-lg border text-xs transition-colors ${
                        isActive
                          ? isCurrentDay
                            ? 'bg-teal-800 border-teal-800 text-white font-bold shadow-sm'
                            : 'bg-teal-50 border-teal-200 text-teal-900 font-semibold'
                          : 'bg-slate-50 border-slate-100 text-slate-400 font-normal'
                      }`}
                    >
                      <div className="text-[11px] uppercase tracking-tight">
                        {isUrdu ? dayNamesUr[idx] : dayName.slice(0, 3)}
                      </div>
                      <div className="text-[10px] mt-1">
                        {isActive ? (
                          <span className={isCurrentDay ? 'text-teal-200' : 'text-teal-700'}>
                            {selectedHospital.timeRangeEn.split('–')[0]?.trim()}
                          </span>
                        ) : (
                          <span className="text-slate-300">—</span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Action buttons for this specific hospital */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                onClick={() => onSelectHospitalForBooking(selectedHospital.id)}
                className="flex items-center gap-2 px-5 py-3 bg-teal-800 hover:bg-teal-900 text-white font-semibold text-xs rounded-lg transition-colors shadow-sm"
              >
                <Calendar className="w-4 h-4" />
                <span>
                  {isUrdu
                    ? `${selectedHospital.nameUr} کے لیے وقت لیں`
                    : `Book at ${selectedHospital.nameEn}`}
                </span>
              </button>

              <a
                href={`https://wa.me/${config.whatsapp.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
                  `Assalam-o-Alaikum, I want to book an appointment with Dr. Muhammad Fayyaz at ${selectedHospital.nameEn} (${selectedHospital.scheduleEn}).`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-3 bg-emerald-700 hover:bg-emerald-800 text-white font-medium text-xs rounded-lg transition-colors shadow-sm"
              >
                <MessageSquare className="w-4 h-4" />
                <span>{isUrdu ? 'واٹس ایپ پر وقت کی تصدیق' : 'WhatsApp Slot Confirmation'}</span>
              </a>

              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  selectedHospital.nameEn + ' ' + selectedHospital.addressEn
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3 py-3 text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-lg text-xs font-medium transition-colors"
              >
                <Navigation className="w-3.5 h-3.5 text-teal-700" />
                <span>{isUrdu ? 'گوگل میپ پر راستہ دیکھیں' : 'Google Maps Directions'}</span>
              </a>
            </div>

            {/* Verification / Holiday Notice as per Setup Guide */}
            <div className="pt-3 border-t border-slate-100 flex items-start gap-2 text-xs text-slate-500">
              <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <span>
                {isUrdu
                  ? 'نوٹ: برائے کرم ہسپتال روانگی سے قبل واٹس ایپ یا فون پر ڈاکٹر صاحب کی موجودگی اور چھٹیوں کے شیڈول کی تصدیق فرما لیں۔'
                  : 'Notice: Please confirm availability via WhatsApp or phone before departing for the clinic, especially on national holidays or surgical emergency days.'}
              </span>
            </div>
          </div>

          {/* Right Column: Map Preview / Embed */}
          <div className="lg:col-span-5 bg-slate-100 p-6 sm:p-10 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-slate-200">
            <div>
              <div className="text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                {isUrdu ? 'نقشہ اور لوکیشن' : 'Location Navigation'}
              </div>

              {/* If user configured an exact Google Maps embed URL via customizer */}
              {config.mapsEmbedUrl ? (
                <div className="rounded-xl overflow-hidden border border-slate-300 h-64 sm:h-72 w-full bg-slate-200 mb-4">
                  <iframe
                    src={config.mapsEmbedUrl}
                    className="w-full h-full border-0"
                    loading="lazy"
                    title={`Google Maps embed for ${selectedHospital.nameEn}`}
                  />
                </div>
              ) : (
                /* Clean stylized directions preview */
                <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4 mb-4">
                  <div className="h-44 bg-slate-100 rounded-lg relative overflow-hidden border border-slate-200 flex flex-col items-center justify-center text-center p-4">
                    {/* Abstract road map grid pattern */}
                    <div className="absolute inset-0 opacity-15 bg-[linear-gradient(to_right,#64748b_1px,transparent_1px),linear-gradient(to_bottom,#64748b_1px,transparent_1px)] bg-[size:20px_20px]" />
                    <div className="w-12 h-12 rounded-full bg-teal-800 text-white flex items-center justify-center shadow-lg relative z-10 mb-2">
                      <MapPin className="w-6 h-6 text-teal-200" />
                    </div>
                    <div className="font-bold text-slate-900 text-sm relative z-10">
                      {selectedHospital.nameEn}
                    </div>
                    <div className="text-xs text-slate-500 relative z-10 max-w-xs mt-0.5">
                      {selectedHospital.areaEn}
                    </div>
                  </div>

                  <div className="text-xs text-slate-500 space-y-1">
                    <p className="font-semibold text-slate-700">WordPress Setup Guide Note:</p>
                    <p>
                      {isUrdu
                        ? 'آپ ورڈپریس کسٹمائزر (Appearance → Customize → Dr Fayyaz Website Details) میں گوگل میپ کا درست ایمبیڈ لنک ڈال سکتے ہیں۔'
                        : 'Exact Google Maps embed URL can be added in WordPress Dashboard (Appearance → Customize → Dr Fayyaz Website Details).'}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Emergency Department Notice */}
            <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-900 space-y-1">
              <div className="font-bold flex items-center gap-1.5 text-rose-800">
                <ShieldAlert className="w-4 h-4 text-rose-600 shrink-0" />
                <span>{isUrdu ? 'ہنگامی صورتحال کے لیے ہدایات' : 'Emergency Assistance Notice'}</span>
              </div>
              <p className="leading-relaxed">
                {isUrdu
                  ? 'پیشاب کی اچانک بندش یا شدید درد کی صورت میں وقت ضائع کیے بغیر اقراء میڈیکل کمپلیکس یا فاروق ہسپتال کے 24 گھنٹے ایمرجنسی وارڈ تشریف لے جائیں۔'
                  : 'For acute retention, uncontrollable bleeding, or severe renal colic, do not wait for evening OPD. Present directly to the 24/7 Emergency Room of Iqra Medical Complex or Farooq Hospital.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
