import React, { useState } from 'react';
import { X, Sliders, Check, Download, ExternalLink, Code2, Palette, Phone, Mail, Map, RefreshCw } from 'lucide-react';
import { ThemeConfig } from '../types';
import { generateWordPressThemeZip } from '../utils/themeZipGenerator';

interface ThemeCustomizerModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: ThemeConfig;
  onUpdateConfig: (newConfig: ThemeConfig) => void;
}

export const ThemeCustomizerModal: React.FC<ThemeCustomizerModalProps> = ({
  isOpen,
  onClose,
  config,
  onUpdateConfig,
}) => {
  const [activeTab, setActiveTab] = useState<'settings' | 'code' | 'export'>('settings');
  const [formConfig, setFormConfig] = useState<ThemeConfig>(config);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateConfig(formConfig);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  const handleDownloadZip = async () => {
    try {
      setDownloading(true);
      const zipBlob = await generateWordPressThemeZip(formConfig);
      const url = URL.createObjectURL(zipBlob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'dr-fayyaz-urology-wordpress-theme-updated.zip';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      setDownloadSuccess(true);
      setTimeout(() => setDownloadSuccess(false), 3500);
    } catch (err) {
      console.error('Failed to create theme zip', err);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="relative w-full max-w-3xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden my-8">
        {/* Customizer Top Header styled like WordPress Admin */}
        <div className="bg-slate-900 text-white p-5 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded bg-teal-700 flex items-center justify-center font-serif text-sm font-bold text-white shadow-xs">
              W
            </div>
            <div>
              <div className="text-xs text-teal-400 font-semibold tracking-wide">
                WordPress Customizer Preview
              </div>
              <h3 className="text-base font-bold text-white">
                Appearance → Customize → Dr Fayyaz Website Details
              </h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
            aria-label="Close customizer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Customizer Tabs */}
        <div className="flex items-center gap-1 px-6 pt-3 border-b border-slate-200 bg-slate-50 text-xs">
          <button
            onClick={() => setActiveTab('settings')}
            className={`px-4 py-2.5 font-semibold border-b-2 transition-colors ${
              activeTab === 'settings'
                ? 'border-teal-700 text-teal-900 bg-white rounded-t'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            Customizer Fields
          </button>
          <button
            onClick={() => setActiveTab('code')}
            className={`px-4 py-2.5 font-semibold border-b-2 transition-colors ${
              activeTab === 'code'
                ? 'border-teal-700 text-teal-900 bg-white rounded-t'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            Theme Code Files (functions.php)
          </button>
          <button
            onClick={() => setActiveTab('export')}
            className={`px-4 py-2.5 font-semibold border-b-2 transition-colors ${
              activeTab === 'export'
                ? 'border-teal-700 text-teal-900 bg-white rounded-t'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            Download Theme ZIP
          </button>
        </div>

        {/* Tab 1: Live Customizer Form */}
        {activeTab === 'settings' && (
          <form onSubmit={handleSave} className="p-6 sm:p-8 space-y-6">
            <div className="text-xs text-slate-600 bg-teal-50 border border-teal-200 p-3.5 rounded-lg">
              Any changes made here instantly reflect on the preview website and will be bundled into your downloadable WordPress theme!
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Clinic Phone / WhatsApp Number
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    value={formConfig.phone}
                    onChange={(e) => setFormConfig({ ...formConfig, phone: e.target.value })}
                    className="w-full pl-9 pr-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-700 focus:outline-none"
                  />
                </div>
                <p className="text-[11px] text-slate-500 mt-1">Default: +92 312 4165202</p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Appointment Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="email"
                    value={formConfig.email}
                    onChange={(e) => setFormConfig({ ...formConfig, email: e.target.value })}
                    className="w-full pl-9 pr-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-700 focus:outline-none"
                  />
                </div>
                <p className="text-[11px] text-slate-500 mt-1">
                  Default: info.drfayyaz.urologist@gmail.com
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Doctor Display Name (English)
                </label>
                <input
                  type="text"
                  value={formConfig.doctorNameEn}
                  onChange={(e) => setFormConfig({ ...formConfig, doctorNameEn: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-700 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Doctor Display Name (Urdu)
                </label>
                <input
                  type="text"
                  value={formConfig.doctorNameUr}
                  onChange={(e) => setFormConfig({ ...formConfig, doctorNameUr: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-700 focus:outline-none font-urdu text-right"
                />
              </div>
            </div>

            {/* Google Maps Embed URL field (Step 7 in setup guide) */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Google Maps Embed URL (Step 7 of Setup Guide)
              </label>
              <div className="relative">
                <Map className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="url"
                  placeholder="https://www.google.com/maps/embed?pb=..."
                  value={formConfig.mapsEmbedUrl}
                  onChange={(e) => setFormConfig({ ...formConfig, mapsEmbedUrl: e.target.value })}
                  className="w-full pl-9 pr-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-700 focus:outline-none font-mono text-xs"
                />
              </div>
              <p className="text-[11px] text-slate-500 mt-1">
                From setup guide: Hospital branches are known, but map embed is left customizable so you can insert the exact Google Maps coordinates.
              </p>
            </div>

            {/* Save & Reset buttons */}
            <div className="flex items-center justify-between pt-4 border-t border-slate-200">
              <button
                type="button"
                onClick={() => {
                  setFormConfig({
                    ...formConfig,
                    phone: '+92 312 4165202',
                    email: 'info.drfayyaz.urologist@gmail.com',
                    doctorNameEn: 'Dr. Muhammad Fayyaz',
                    doctorNameUr: 'ڈاکٹر محمد فیاض',
                    mapsEmbedUrl: '',
                  });
                }}
                className="text-xs text-slate-500 hover:text-slate-800 flex items-center gap-1"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Reset to Setup Guide Defaults</span>
              </button>

              <div className="flex items-center gap-3">
                {savedSuccess && (
                  <span className="text-xs font-semibold text-emerald-700 flex items-center gap-1">
                    <Check className="w-4 h-4" />
                    <span>Saved & Applied!</span>
                  </span>
                )}
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-teal-800 hover:bg-teal-900 text-white font-semibold text-xs rounded-lg transition-colors shadow-sm"
                >
                  Save & Update Live Site
                </button>
              </div>
            </div>
          </form>
        )}

        {/* Tab 2: Theme Code Preview */}
        {activeTab === 'code' && (
          <div className="p-6 space-y-4">
            <div className="text-xs text-slate-600">
              Below is the exact WordPress Customizer code that registers the fields in WordPress Dashboard under <strong>Appearance → Customize → Dr Fayyaz Website Details</strong>:
            </div>
            <pre className="bg-slate-900 text-slate-200 p-4 rounded-xl text-xs font-mono overflow-x-auto max-h-96 leading-relaxed">
{`/**
 * Register 'Dr Fayyaz Website Details' Customizer Section
 * File: functions.php
 */
function dr_fayyaz_customize_register($wp_customize) {
    $wp_customize->add_section('dr_fayyaz_website_details', array(
        'title'       => __('Dr Fayyaz Website Details', 'dr-fayyaz-urology'),
        'description' => __('Configure clinic phone, WhatsApp, appointment email, and hospital settings.', 'dr-fayyaz-urology'),
        'priority'    => 30,
    ));

    // Clinic Phone / WhatsApp
    $wp_customize->add_setting('dr_fayyaz_phone', array(
        'default'           => '${formConfig.phone}',
        'sanitize_callback' => 'sanitize_text_field',
    ));
    $wp_customize->add_control('dr_fayyaz_phone', array(
        'label'    => __('Clinic Phone / WhatsApp', 'dr-fayyaz-urology'),
        'section'  => 'dr_fayyaz_website_details',
        'type'     => 'text',
    ));

    // Appointment Email
    $wp_customize->add_setting('dr_fayyaz_email', array(
        'default'           => '${formConfig.email}',
        'sanitize_callback' => 'sanitize_email',
    ));
    $wp_customize->add_control('dr_fayyaz_email', array(
        'label'    => __('Appointment Email Address', 'dr-fayyaz-urology'),
        'section'  => 'dr_fayyaz_website_details',
        'type'     => 'email',
    ));
}
add_action('customize_register', 'dr_fayyaz_customize_register');`}
            </pre>
          </div>
        )}

        {/* Tab 3: Download ZIP */}
        {activeTab === 'export' && (
          <div className="p-8 text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-teal-100 text-teal-800 mx-auto flex items-center justify-center">
              <Download className="w-8 h-8" />
            </div>

            <div className="max-w-md mx-auto">
              <h4 className="text-xl font-bold text-slate-900 mb-2">
                Download WordPress Theme ZIP Package
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                As detailed in Step 3 of the setup guide: download <code className="bg-slate-100 text-slate-800 px-1.5 py-0.5 rounded font-mono">dr-fayyaz-urology-wordpress-theme-updated.zip</code> ready to upload directly via <strong>Appearance → Themes → Add New Theme → Upload Theme</strong> in WordPress.
              </p>
            </div>

            <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl max-w-md mx-auto text-left text-xs text-slate-600 space-y-1">
              <div><strong>Package:</strong> dr-fayyaz-urology-wordpress-theme-updated.zip</div>
              <div><strong>Version:</strong> 2.1.0 (WordPress 6.0+)</div>
              <div><strong>Included:</strong> style.css, functions.php, header.php, footer.php, front-page.php, readme.txt</div>
            </div>

            <button
              onClick={handleDownloadZip}
              disabled={downloading}
              className="px-6 py-3 bg-teal-800 hover:bg-teal-900 text-white font-semibold text-xs rounded-lg transition-colors inline-flex items-center gap-2 shadow-sm disabled:opacity-50"
            >
              <Download className="w-4 h-4" />
              <span>
                {downloadSuccess
                  ? 'Theme ZIP Downloaded!'
                  : downloading
                  ? 'Bundling ZIP Package...'
                  : 'Download ZIP (dr-fayyaz-urology-wordpress-theme-updated.zip)'}
              </span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
