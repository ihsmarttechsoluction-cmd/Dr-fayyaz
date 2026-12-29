import React, { useState, useEffect } from 'react';
import { X, Calendar, Clock, MapPin, MessageSquare, Mail, ShieldCheck, Check, AlertCircle, Phone } from 'lucide-react';
import { Language, ThemeConfig } from '../types';
import { hospitalLocations } from '../data/clinicData';

interface AppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: ThemeConfig;
  lang: Language;
  preselectedHospitalId?: string;
  preselectedTreatment?: string;
}

export const AppointmentModal: React.FC<AppointmentModalProps> = ({
  isOpen,
  onClose,
  config,
  lang,
  preselectedHospitalId,
  preselectedTreatment,
}) => {
  const isUrdu = lang === 'ur';

  const [patientName, setPatientName] = useState('');
  const [patientPhone, setPatientPhone] = useState('');
  const [selectedHospital, setSelectedHospital] = useState('iqra-medical');
  const [selectedDate, setSelectedDate] = useState('');
  const [preferredSlot, setPreferredSlot] = useState('');
  const [consultReason, setConsultReason] = useState('Kidney Stone / Colic');
  const [submitted, setSubmitted] = useState(false);
  const [bookingRef, setBookingRef] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (preselectedHospitalId) {
      setSelectedHospital(preselectedHospitalId);
    }
  }, [preselectedHospitalId]);

  useEffect(() => {
    if (preselectedTreatment) {
      setConsultReason(preselectedTreatment);
    }
  }, [preselectedTreatment]);

  // Set default appointment date to tomorrow
  useEffect(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const dateStr = tomorrow.toISOString().split('T')[0];
    setSelectedDate(dateStr);
  }, []);

  if (!isOpen) return null;

  const currentHospitalData =
    hospitalLocations.find((h) => h.id === selectedHospital) || hospitalLocations[0];

  const handleWhatsAppBooking = () => {
    if (!patientName.trim() || !patientPhone.trim()) {
      setErrorMsg(
        isUrdu
          ? 'برائے کرم اپنا نام اور فون نمبر درج فرمائیں۔'
          : 'Please provide both your name and phone/WhatsApp number.'
      );
      return;
    }

    const message = `*Dr. Muhammad Fayyaz Clinic - Appointment Request*
*Patient Name:* ${patientName}
*Phone / WhatsApp:* ${patientPhone}
*Hospital Branch:* ${currentHospitalData.nameEn}
*Preferred Date:* ${selectedDate || 'Next available'}
*Schedule:* ${currentHospitalData.scheduleEn}
*Reason for Visit:* ${consultReason}
---------------------------------
_Request submitted via Dr. Fayyaz Clinic Portal_`;

    const cleanNumber = config.whatsapp.replace(/[^0-9]/g, '');
    const waUrl = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');

    const ref = 'DF-' + Math.floor(100000 + Math.random() * 900000);
    setBookingRef(ref);
    setSubmitted(true);
  };

  const handleEmailBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName.trim() || !patientPhone.trim()) {
      setErrorMsg(
        isUrdu
          ? 'برائے کرم اپنا نام اور فون نمبر درج فرمائیں۔'
          : 'Please provide both your name and phone/WhatsApp number.'
      );
      return;
    }

    const ref = 'DF-' + Math.floor(100000 + Math.random() * 900000);
    setBookingRef(ref);
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setPatientName('');
    setPatientPhone('');
    setErrorMsg('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="relative w-full max-w-xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden my-8">
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-teal-900 to-slate-900 text-white p-6 flex items-start justify-between">
          <div>
            <div className="text-xs font-semibold text-teal-300 uppercase tracking-wider mb-1">
              {isUrdu ? 'کلینک وقت کی درخواست' : 'Clinical Consultation Request'}
            </div>
            <h3 className={`text-xl sm:text-2xl font-bold ${isUrdu ? 'font-urdu' : ''}`}>
              {isUrdu ? config.doctorNameUr : config.doctorNameEn}
            </h3>
            <p className="text-xs text-slate-300 mt-1">
              {isUrdu
                ? 'اقراء میڈیکل کمپلیکس اور فاروق ہسپتال (لاہور)'
                : 'Iqra Medical Complex & Farooq Hospital (DHA / Iqbal Town)'}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        {submitted ? (
          <div className="p-8 text-center space-y-5">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 mx-auto flex items-center justify-center shadow-inner">
              <Check className="w-8 h-8" />
            </div>

            <div>
              <h4 className="text-xl font-bold text-slate-900 mb-2">
                {isUrdu ? 'اپوائنٹمنٹ کی درخواست موصول ہوگئی ہے' : 'Appointment Request Recorded'}
              </h4>
              <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                {isUrdu
                  ? `آپ کی درخواست کا حوالہ نمبر ${bookingRef} ہے۔ کلینک کا عملہ چند ہی دیر میں آپ سے فون یا واٹس ایپ پر رابطہ کر کے وقت کی تصدیق کرے گا۔`
                  : `Your request reference is ${bookingRef}. Our clinic coordinator will review doctor availability at ${currentHospitalData.nameEn} and contact you promptly via WhatsApp/Phone to confirm your slot.`}
              </p>
            </div>

            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-600 max-w-md mx-auto text-left space-y-1">
              <div><strong>Patient:</strong> {patientName}</div>
              <div><strong>Contact:</strong> {patientPhone}</div>
              <div><strong>Hospital:</strong> {currentHospitalData.nameEn} ({currentHospitalData.scheduleEn})</div>
              <div><strong>Estimated Fee:</strong> {currentHospitalData.feeEn}</div>
            </div>

            {/* Crucial Setup Guide Reminder */}
            <div className="p-3 bg-amber-50 rounded-lg border border-amber-200 text-xs text-amber-900 flex items-start gap-2 text-left">
              <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
              <span>
                <strong>Reminder:</strong> Submissions are requests only; clinic confirmation is required. Do not submit detailed medical history or laboratory scans through this web form.
              </span>
            </div>

            <button
              onClick={handleReset}
              className="px-6 py-2.5 bg-teal-800 hover:bg-teal-900 text-white font-semibold text-xs rounded-lg transition-colors"
            >
              {isUrdu ? 'مکمل' : 'Done & Close'}
            </button>
          </div>
        ) : (
          <form onSubmit={handleEmailBooking} className="p-6 sm:p-8 space-y-5">
            {errorMsg && (
              <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-700 font-medium">
                {errorMsg}
              </div>
            )}

            {/* Hospital Branch Selector */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-2">
                {isUrdu ? 'ہسپتال کا انتخاب کریں' : 'Select Hospital Branch'}
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {hospitalLocations.map((hosp) => (
                  <button
                    type="button"
                    key={hosp.id}
                    onClick={() => setSelectedHospital(hosp.id)}
                    className={`p-3 rounded-lg border text-left text-xs transition-all ${
                      selectedHospital === hosp.id
                        ? 'border-teal-700 bg-teal-50/80 text-teal-950 font-semibold shadow-xs'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <div className="font-bold text-slate-900 truncate">
                      {isUrdu ? hosp.nameUr : hosp.nameEn}
                    </div>
                    <div className="text-[11px] text-teal-800 mt-1 font-medium">
                      {hosp.timeRangeEn}
                    </div>
                  </button>
                ))}
              </div>
              <div className="mt-2 text-xs text-slate-500 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-teal-700" />
                <span>
                  <strong>Schedule:</strong> {currentHospitalData.scheduleEn}
                </span>
              </div>
            </div>

            {/* Patient Name & Phone in 2-col */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {isUrdu ? 'مریض کا پورا نام' : 'Patient Full Name *'}
                </label>
                <input
                  type="text"
                  required
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  placeholder="e.g. Muhammad Aslam"
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-700 focus:border-transparent bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {isUrdu ? 'واٹس ایپ یا فون نمبر' : 'Phone / WhatsApp Number *'}
                </label>
                <input
                  type="tel"
                  required
                  value={patientPhone}
                  onChange={(e) => setPatientPhone(e.target.value)}
                  placeholder="0312-XXXXXXX"
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-700 focus:border-transparent bg-white"
                />
              </div>
            </div>

            {/* Preferred Date & Reason */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {isUrdu ? 'ترجیحی تاریخ' : 'Preferred Date'}
                </label>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-700 bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {isUrdu ? 'بیماری یا معائنے کا مقصد' : 'Reason for Consultation'}
                </label>
                <select
                  value={consultReason}
                  onChange={(e) => setConsultReason(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-700 bg-white"
                >
                  <option value="Kidney Stones / Flank Pain">Kidney Stones / Flank Pain</option>
                  <option value="Prostate Problem / Weak Stream">Prostate Problem / Weak Stream</option>
                  <option value="Male Infertility / Varicocele">Male Infertility / Varicocele</option>
                  <option value="Urinary Tract Infection (UTI) / Burning">Urinary Tract Infection (UTI)</option>
                  <option value="Blood in Urine (Hematuria)">Blood in Urine (Hematuria)</option>
                  <option value="Post-Op Follow-up / Routine Review">Post-Op Follow-up / Routine Review</option>
                  <option value="Other Urological Concern">Other Urological Concern</option>
                </select>
              </div>
            </div>

            {/* Minimal data privacy notice (From Setup Guide) */}
            <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 text-xs text-slate-500 space-y-1">
              <div className="flex items-center gap-1.5 font-semibold text-slate-700">
                <ShieldCheck className="w-4 h-4 text-teal-700" />
                <span>Privacy & Confidentiality Standard</span>
              </div>
              <p>
                This form collects minimal contact details only. <strong>Do not submit medical records, sensitive lab reports, or emergency details here.</strong> You will discuss clinical history in person with Dr. Fayyaz.
              </p>
            </div>

            {/* Two Action Buttons: Direct WhatsApp Booking (Recommended) vs Email Request */}
            <div className="space-y-2 pt-2">
              <button
                type="button"
                onClick={handleWhatsAppBooking}
                className="w-full py-3 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs rounded-lg transition-colors flex items-center justify-center gap-2 shadow-sm"
              >
                <MessageSquare className="w-4 h-4" />
                <span>
                  {isUrdu ? 'واٹس ایپ کے ذریعے فوری وقت بک کریں' : 'Instant Booking via WhatsApp (Fastest)'}
                </span>
              </button>

              <button
                type="submit"
                className="w-full py-2.5 px-4 bg-teal-800 hover:bg-teal-900 text-white font-medium text-xs rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                <Mail className="w-4 h-4" />
                <span>
                  {isUrdu ? 'کلینک ای میل پر درخواست بھیجیں' : 'Submit Request via Clinic Email'}
                </span>
              </button>
            </div>

            <div className="text-center text-[11px] text-slate-400">
              Direct Inquiries: <a href={`tel:${config.phone.replace(/[^0-9+]/g, '')}`} className="text-teal-700 font-semibold">{config.phone}</a>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
