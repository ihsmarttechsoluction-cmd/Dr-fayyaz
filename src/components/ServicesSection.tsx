import React, { useState } from 'react';
import { Sparkles, Activity, CheckCircle2, ChevronRight, Stethoscope, Clock, ShieldCheck } from 'lucide-react';
import { Language, TreatmentItem } from '../types';
import { treatmentItems } from '../data/clinicData';

interface ServicesSectionProps {
  lang: Language;
  onSelectTreatmentForBooking: (treatmentTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  lang,
  onSelectTreatmentForBooking,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [expandedId, setExpandedId] = useState<string | null>(treatmentItems[0].id);
  const isUrdu = lang === 'ur';

  const categories = [
    { id: 'all', labelEn: 'All Specializations', labelUr: 'تمام شعبہ جات' },
    { id: 'stones', labelEn: 'Kidney Stones (Laser & PCNL)', labelUr: 'گردے کی پتھری' },
    { id: 'prostate', labelEn: 'Prostate & BPH', labelUr: 'پروسٹیٹ غدود' },
    { id: 'andrology', labelEn: 'Male Infertility & Sexual Health', labelUr: 'مردانہ بانجھ پن' },
    { id: 'laparoscopic', labelEn: 'Laparoscopic Surgery', labelUr: 'کی ہول سرجری' },
    { id: 'general', labelEn: 'UTI & Pediatric Care', labelUr: 'انفیکشن و بچوں کا علاج' },
  ];

  const filteredItems =
    activeCategory === 'all'
      ? treatmentItems
      : treatmentItems.filter((item) => item.category === activeCategory);

  return (
    <section id="treatments" className="py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="text-xs font-semibold text-teal-800 uppercase tracking-wider mb-2">
            {isUrdu ? 'طبی و سرجیکل خدمات' : 'Clinical Specialties & Surgical Procedures'}
          </div>
          <h2
            className={`text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight mb-4 ${
              isUrdu ? 'font-urdu text-4xl' : 'font-display'
            }`}
          >
            {isUrdu ? 'جدید یورولوجی و اینڈرو لوجی علاج' : 'Advanced Urological & Andrological Care'}
          </h2>
          <p className={`text-slate-600 text-base leading-relaxed ${isUrdu ? 'font-urdu text-lg' : ''}`}>
            {isUrdu
              ? 'ڈاکٹر محمد فیاض جدید ترین ٹیکنالوجی، کم سے کم چیر پھاڑ (Minimally Invasive) اور بین الاقوامی معیار کے اصولوں کے مطابق مریضوں کا علاج کرتے ہیں۔'
              : 'Dr. Muhammad Fayyaz specializes in minimally invasive endourology, laser lithotripsy, and microscopic andrological surgery designed for faster recovery and high patient safety.'}
          </p>
        </div>

        {/* Interactive Filter Tabs (Buttons conforming to anti-slop guidelines) */}
        <div className="flex flex-wrap items-center gap-2 mb-10 pb-2 border-b border-slate-200">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-teal-800 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:text-slate-900 hover:bg-slate-200'
                } ${isUrdu ? 'font-urdu text-sm' : ''}`}
              >
                {isUrdu ? cat.labelUr : cat.labelEn}
              </button>
            );
          })}
        </div>

        {/* Treatments Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => {
            const isExpanded = expandedId === item.id;

            return (
              <div
                key={item.id}
                className="bg-slate-50 hover:bg-white rounded-xl border border-slate-200 hover:border-teal-300 p-6 sm:p-7 transition-all hover:shadow-md flex flex-col justify-between"
              >
                <div>
                  {/* Category unboxed indicator */}
                  <div className="text-[11px] font-semibold text-teal-800 uppercase tracking-wider mb-2">
                    {item.category.toUpperCase()}
                  </div>

                  {/* Title */}
                  <h3
                    className={`text-lg font-bold text-slate-900 mb-3 ${
                      isUrdu ? 'font-urdu text-xl text-right' : ''
                    }`}
                  >
                    {isUrdu ? item.titleUr : item.titleEn}
                  </h3>

                  {/* Summary */}
                  <p
                    className={`text-sm text-slate-600 mb-5 leading-relaxed ${
                      isUrdu ? 'font-urdu text-right text-base' : ''
                    }`}
                  >
                    {isUrdu ? item.summaryUr : item.summaryEn}
                  </p>

                  {/* Detailed procedures list */}
                  <div className="space-y-2 mb-5">
                    {(isUrdu ? item.detailsUr : item.detailsEn).map((point, idx) => (
                      <div
                        key={idx}
                        className={`flex items-start gap-2 text-xs text-slate-700 ${
                          isUrdu ? 'flex-row-reverse text-right font-urdu' : ''
                        }`}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer specs & CTA */}
                <div className="pt-4 border-t border-slate-200/80 space-y-3">
                  <div className="space-y-1 text-[11px] text-slate-500">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-slate-600">
                        {isUrdu ? 'ٹیکنالوجی:' : 'Technology:'}
                      </span>
                      <span className="font-semibold text-slate-800">
                        {isUrdu ? item.techUsedUr : item.techUsedEn}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-slate-600">
                        {isUrdu ? 'بحالی کا دورانیہ:' : 'Recovery:'}
                      </span>
                      <span className="text-teal-800 font-medium">
                        {isUrdu ? item.recoveryUr : item.recoveryEn}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => onSelectTreatmentForBooking(isUrdu ? item.titleUr : item.titleEn)}
                    className="w-full py-2.5 px-3 bg-white hover:bg-teal-50 border border-slate-300 hover:border-teal-500 text-teal-900 font-semibold text-xs rounded-lg transition-colors flex items-center justify-center gap-1.5 shadow-xs"
                  >
                    <span>{isUrdu ? 'اس علاج کے لیے مشاورت لیں' : 'Consult on this Condition'}</span>
                    <ChevronRight className="w-3.5 h-3.5 text-teal-600" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
