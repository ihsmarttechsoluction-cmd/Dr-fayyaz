import React, { useState } from 'react';
import { Star, CheckCircle, ChevronDown, ChevronUp, AlertCircle, MessageSquare } from 'lucide-react';
import { Language, ThemeConfig } from '../types';
import { patientReviews, faqList } from '../data/clinicData';

interface TestimonialsFAQProps {
  config: ThemeConfig;
  lang: Language;
}

export const TestimonialsFAQ: React.FC<TestimonialsFAQProps> = ({ config, lang }) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const isUrdu = lang === 'ur';

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  return (
    <section id="reviews" className="py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Part 1: Patient Reviews */}
        <div>
          <div className="max-w-3xl mb-10">
            <div className="text-xs font-semibold text-teal-800 uppercase tracking-wider mb-2">
              {isUrdu ? 'مریضوں کے تاثرات' : 'Patient Experiences & Verified Visits'}
            </div>
            <h2
              className={`text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight mb-3 ${
                isUrdu ? 'font-urdu text-4xl' : 'font-display'
              }`}
            >
              {isUrdu ? 'مریضوں کی رائے اور اطمینان' : 'Clinical Feedback & Outcomes'}
            </h2>
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <CheckCircle className="w-3.5 h-3.5 text-teal-700" />
              <span>
                {isUrdu
                  ? 'صرف مریضوں کی اجازت سے شائع شدہ تصدیق شدہ تجربات'
                  : 'Published strictly with verified patient consent. Reviews reflect genuine clinical visits.'}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {patientReviews.map((rev) => (
              <div
                key={rev.id}
                className="bg-slate-50 rounded-xl border border-slate-200 p-6 flex flex-col justify-between"
              >
                <div>
                  {/* Star rating */}
                  <div className="flex items-center gap-1 mb-3">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                    <span className="text-xs font-semibold text-slate-700 ml-1.5 tabular-nums">5.0</span>
                  </div>

                  {/* Treatment unboxed badge */}
                  <div className="text-xs font-semibold text-teal-800 mb-2">
                    {isUrdu ? rev.treatmentUr : rev.treatmentEn}
                  </div>

                  {/* Comment */}
                  <p
                    className={`text-sm text-slate-700 leading-relaxed italic mb-4 ${
                      isUrdu ? 'font-urdu text-right not-italic text-base' : ''
                    }`}
                  >
                    "{isUrdu ? rev.commentUr : rev.commentEn}"
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-200/80 flex items-center justify-between text-xs">
                  <div>
                    <div className="font-bold text-slate-900">{rev.author}</div>
                    <div className="text-slate-500 text-[11px]">{rev.location}</div>
                  </div>
                  <span className="text-[10px] text-teal-800 font-medium bg-teal-50 px-2 py-0.5 rounded border border-teal-200">
                    {rev.date}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Setup Guide Mandatory Disclosure */}
          <div className="mt-6 p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-3 text-xs text-slate-500">
            <AlertCircle className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              <strong>WordPress Policy Note:</strong> As outlined in the clinic setup guide, genuine patient reviews are documented with explicit authorization. If you have been treated by Dr. Muhammad Fayyaz and wish to submit feedback, please send your verified visit summary to our clinic coordinator at{' '}
              <a href={`mailto:${config.email}`} className="text-teal-700 underline font-medium">
                {config.email}
              </a>.
            </p>
          </div>
        </div>

        {/* Part 2: Frequently Asked Questions */}
        <div id="faq" className="pt-10 border-t border-slate-200">
          <div className="max-w-3xl mb-10">
            <div className="text-xs font-semibold text-teal-800 uppercase tracking-wider mb-2">
              {isUrdu ? 'عام پوچھے جانے والے سوالات' : 'Patient Information & FAQ'}
            </div>
            <h2
              className={`text-3xl font-bold text-slate-900 tracking-tight mb-3 ${
                isUrdu ? 'font-urdu text-4xl' : 'font-display'
              }`}
            >
              {isUrdu ? 'ضروری طبی معلومات اور رہنمائی' : 'Frequently Asked Clinical Questions'}
            </h2>
            <p className="text-slate-600 text-sm">
              {isUrdu
                ? 'اپوائنٹمنٹ، ہسپتال کے اوقات، فیس اور طریقہ علاج کے متعلق اکثر پوچھے گئے سوالات۔'
                : 'Answers regarding hospital consultations, laser surgery recovery, and appointment procedures.'}
            </p>
          </div>

          <div className="max-w-4xl space-y-3">
            {faqList.map((faq, index) => {
              const isOpen = openFaqIndex === index;

              return (
                <div
                  key={index}
                  className="rounded-xl border border-slate-200 overflow-hidden transition-all"
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full p-5 text-left bg-slate-50 hover:bg-slate-100 flex items-center justify-between gap-4 transition-colors"
                  >
                    <span
                      className={`text-sm sm:text-base font-semibold text-slate-900 ${
                        isUrdu ? 'font-urdu text-right text-lg' : ''
                      }`}
                    >
                      {isUrdu ? faq.qUr : faq.qEn}
                    </span>
                    <span className="p-1 rounded bg-white border border-slate-200 text-slate-500 shrink-0">
                      {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="p-5 bg-white border-t border-slate-100 text-sm text-slate-600 leading-relaxed">
                      <p className={isUrdu ? 'font-urdu text-right text-base' : ''}>
                        {isUrdu ? faq.aUr : faq.aEn}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
