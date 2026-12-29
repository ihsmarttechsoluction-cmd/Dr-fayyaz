import React, { useState } from 'react';
import { X, BookOpen, CheckSquare, Square, Download, ExternalLink, Check, Copy, AlertCircle, ShieldCheck } from 'lucide-react';
import { ThemeConfig } from '../types';
import { generateWordPressThemeZip } from '../utils/themeZipGenerator';

interface WordPressSetupGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: ThemeConfig;
}

export const WordPressSetupGuideModal: React.FC<WordPressSetupGuideModalProps> = ({
  isOpen,
  onClose,
  config,
}) => {
  const [completedSteps, setCompletedSteps] = useState<Record<number, boolean>>({});
  const [copiedText, setCopiedText] = useState<string | null>(null);
  const [downloading, setDownloading] = useState(false);

  if (!isOpen) return null;

  const toggleStep = (stepNumber: number) => {
    setCompletedSteps((prev) => ({
      ...prev,
      [stepNumber]: !prev[stepNumber],
    }));
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(id);
    setTimeout(() => setCopiedText(null), 2000);
  };

  const handleDownloadZip = async () => {
    try {
      setDownloading(true);
      const zipBlob = await generateWordPressThemeZip(config);
      const url = URL.createObjectURL(zipBlob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'dr-fayyaz-urology-wordpress-theme-updated.zip';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error('Failed to create theme zip', err);
    } finally {
      setDownloading(false);
    }
  };

  const steps = [
    {
      num: 1,
      title: 'Buy domain and hosting',
      desc: 'Choose a reputable provider supporting modern WordPress and PHP (>=7.4 / 8.2), automated SSL/HTTPS, daily backups, and reliable mail routing.',
    },
    {
      num: 2,
      title: 'Install WordPress on the domain',
      desc: 'Set up WordPress and force HTTPS across all URLs (Let\'s Encrypt / Cloudflare SSL).',
    },
    {
      num: 3,
      title: 'Download theme ZIP package',
      desc: 'Download dr-fayyaz-urology-wordpress-theme-updated.zip (generated with customizer settings included).',
      actionBtn: true,
    },
    {
      num: 4,
      title: 'Upload theme in WordPress Dashboard',
      desc: 'Go to Appearance → Themes → Add New Theme → Upload Theme.',
    },
    {
      num: 5,
      title: 'Install and activate the theme',
      desc: 'Click Install Now, then activate the theme.',
    },
    {
      num: 6,
      title: 'Configure Dr Fayyaz Website Details in Customizer',
      desc: 'Open Appearance → Customize → Dr Fayyaz Website Details. Confirm phone (+92 312 4165202), WhatsApp, email (info.drfayyaz.urologist@gmail.com), and schedule. Click Publish.',
    },
    {
      num: 7,
      title: 'Add Google Maps embed URL',
      desc: 'The supplied details identify hospital/branch names but the map is left unconfigured in theme settings so you can insert the exact Google Maps embed URL.',
    },
    {
      num: 8,
      title: 'Configure WordPress email delivery (SMTP)',
      desc: 'Set up an SMTP plugin (e.g. WP Mail SMTP or Post SMTP) with the clinic mailbox. Submit a test appointment request and check both inbox and spam folders.',
    },
    {
      num: 9,
      title: 'Add SEO plugin & Google Search Console',
      desc: 'Install Yoast SEO or Rank Math. Configure meta descriptions, XML sitemap, and physician schema. Connect Google Search Console and submit sitemap.',
    },
    {
      num: 10,
      title: 'Comprehensive pre-launch testing',
      desc: 'Test mobile responsiveness, WhatsApp direct links, appointment submission, language toggle, and backups before marketing public launch.',
    },
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="relative w-full max-w-3xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden my-8 max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="bg-slate-900 text-white p-5 flex items-center justify-between border-b border-slate-800 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded bg-sky-700 flex items-center justify-center text-white">
              <BookOpen className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs text-sky-400 font-semibold tracking-wide">
                Setup & Launch Documentation
              </div>
              <h3 className="text-base font-bold text-white">
                Dr. Muhammad Fayyaz Urologist Lahore — WordPress Setup Guide
              </h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-8 text-sm">
          {/* Quick Preconfigured Details Box */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-3">
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              1. Contact Details Preconfigured in Theme
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-white rounded-lg border border-slate-200 flex items-center justify-between">
                <div>
                  <div className="text-slate-500 text-[11px]">Clinic Phone / WhatsApp:</div>
                  <div className="font-bold text-slate-900">{config.phone}</div>
                </div>
                <button
                  onClick={() => copyToClipboard(config.phone, 'phone')}
                  className="p-1.5 text-slate-400 hover:text-slate-700 rounded"
                >
                  {copiedText === 'phone' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>

              <div className="p-3 bg-white rounded-lg border border-slate-200 flex items-center justify-between">
                <div>
                  <div className="text-slate-500 text-[11px]">Appointment Email:</div>
                  <div className="font-bold text-slate-900 truncate max-w-[170px]">{config.email}</div>
                </div>
                <button
                  onClick={() => copyToClipboard(config.email, 'email')}
                  className="p-1.5 text-slate-400 hover:text-slate-700 rounded"
                >
                  {copiedText === 'email' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>
          </div>

          {/* Schedule Summary */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              2. Clinic Schedule Displayed on the Website
            </h4>
            <div className="space-y-2 text-xs">
              <div className="p-3 bg-white rounded-lg border border-slate-200 flex items-center justify-between">
                <span><strong>1. Iqra Medical Complex:</strong> Monday to Saturday</span>
                <span className="font-semibold text-teal-800">7:00 PM – 9:00 PM</span>
              </div>
              <div className="p-3 bg-white rounded-lg border border-slate-200 flex items-center justify-between">
                <span><strong>2. Farooq Hospital, DHA:</strong> Tuesday and Thursday</span>
                <span className="font-semibold text-teal-800">4:00 PM – 6:00 PM</span>
              </div>
              <div className="p-3 bg-white rounded-lg border border-slate-200 flex items-center justify-between">
                <span><strong>3. Farooq Hospital, Allama Iqbal Town:</strong> Monday, Wednesday & Saturday</span>
                <span className="font-semibold text-teal-800">4:00 PM – 6:00 PM</span>
              </div>
            </div>
          </div>

          {/* 10-Step Interactive Installation Checklist */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                3. Installation Checklist & Theme Setup
              </h4>
              <span className="text-xs text-slate-500">
                {Object.values(completedSteps).filter(Boolean).length} of {steps.length} completed
              </span>
            </div>

            <div className="space-y-2.5">
              {steps.map((st) => {
                const isDone = !!completedSteps[st.num];

                return (
                  <div
                    key={st.num}
                    onClick={() => toggleStep(st.num)}
                    className={`p-3.5 rounded-xl border text-xs cursor-pointer transition-colors flex items-start gap-3 ${
                      isDone
                        ? 'bg-emerald-50/50 border-emerald-200 text-slate-800'
                        : 'bg-white border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <button type="button" className="shrink-0 mt-0.5 text-teal-700">
                      {isDone ? (
                        <CheckSquare className="w-4 h-4 text-emerald-600" />
                      ) : (
                        <Square className="w-4 h-4 text-slate-400" />
                      )}
                    </button>

                    <div className="flex-1 space-y-1">
                      <div className="flex items-center justify-between">
                        <span className={`font-bold ${isDone ? 'line-through text-slate-500' : 'text-slate-900'}`}>
                          Step {st.num}: {st.title}
                        </span>
                      </div>
                      <p className="text-slate-600 leading-relaxed">{st.desc}</p>

                      {st.actionBtn && (
                        <div className="pt-2" onClick={(e) => e.stopPropagation()}>
                          <button
                            onClick={handleDownloadZip}
                            disabled={downloading}
                            className="px-3 py-1.5 bg-teal-800 hover:bg-teal-900 text-white font-semibold text-[11px] rounded transition-colors inline-flex items-center gap-1.5"
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span>Download dr-fayyaz-urology-wordpress-theme-updated.zip</span>
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Domain name ideas */}
          <div className="bg-slate-50 rounded-xl p-5 border border-slate-200 space-y-2">
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              4. Domain Name Ideas (from Setup Guide)
            </h4>
            <div className="flex flex-wrap gap-2 text-xs">
              <span className="px-3 py-1 bg-white border border-slate-200 rounded font-mono text-slate-800">
                drmuhammadfayyaz.com
              </span>
              <span className="px-3 py-1 bg-white border border-slate-200 rounded font-mono text-slate-800">
                drfayyazurologist.com
              </span>
              <span className="px-3 py-1 bg-white border border-slate-200 rounded font-mono text-slate-800">
                drfayyaz.com.pk
              </span>
            </div>
            <p className="text-[11px] text-slate-500">
              Tip: Purchase under the doctor's/clinic account and enable auto-renewal and two-factor authentication.
            </p>
          </div>

          {/* Before Public Launch Requirements */}
          <div className="p-5 bg-amber-50 rounded-xl border border-amber-200 text-xs text-amber-950 space-y-2">
            <h4 className="font-bold uppercase tracking-wider flex items-center gap-1.5 text-amber-900">
              <AlertCircle className="w-4 h-4 text-amber-700" />
              <span>5. Mandatory Pre-Launch Protocol</span>
            </h4>
            <ul className="space-y-1.5 text-slate-700 leading-relaxed list-disc pl-4">
              <li>
                <strong>Verify qualifications & registration:</strong> Ensure PMDC/PMC numbers match records.
              </li>
              <li>
                <strong>Authentic reviews only:</strong> Publish genuine patient testimonials only with explicit patient written/verbal consent.
              </li>
              <li>
                <strong>Privacy notice:</strong> Appointment form collects minimal contact data only; never ask patients to upload sensitive urological histories or scans over unencrypted web forms.
              </li>
              <li>
                <strong>Appointment status:</strong> Form submissions are requests; clinic receptionist must confirm exact timing before patient travels to hospital.
              </li>
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-100 border-t border-slate-200 flex items-center justify-between shrink-0">
          <span className="text-xs text-slate-500">
            Source: <code className="text-slate-700 font-mono">dr-fayyaz-website-setup-guide-updated.txt</code>
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs rounded-lg transition-colors"
          >
            Close Guide
          </button>
        </div>
      </div>
    </div>
  );
};
