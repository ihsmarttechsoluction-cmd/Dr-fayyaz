import React from 'react';
import { Sliders, Download, BookOpen, ExternalLink, Sparkles } from 'lucide-react';
import { ThemeConfig } from '../types';
import { generateWordPressThemeZip } from '../utils/themeZipGenerator';

interface WordPressAdminBarProps {
  config: ThemeConfig;
  onOpenCustomizer: () => void;
  onOpenGuide: () => void;
  isCustomizerOpen: boolean;
}

export const WordPressAdminBar: React.FC<WordPressAdminBarProps> = ({
  config,
  onOpenCustomizer,
  onOpenGuide,
}) => {
  const [downloading, setDownloading] = React.useState(false);
  const [downloadSuccess, setDownloadSuccess] = React.useState(false);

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
      setDownloadSuccess(true);
      setTimeout(() => setDownloadSuccess(false), 3500);
    } catch (err) {
      console.error('Failed to create theme zip', err);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="bg-slate-900 text-slate-200 text-xs py-1.5 px-4 border-b border-slate-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
        {/* WordPress branding & quick title */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 font-semibold text-slate-100">
            <span className="w-4 h-4 rounded-full bg-slate-700 flex items-center justify-center font-serif text-[10px] text-teal-400">
              W
            </span>
            <span>WordPress Live Preview</span>
          </div>
          <span className="text-slate-600 hidden sm:inline">|</span>
          <span className="text-slate-400 hidden md:inline truncate max-w-xs">
            Theme: <strong className="text-slate-200">Dr. Fayyaz Urology Lahore</strong> (v2.1.0)
          </span>
        </div>

        {/* Action buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={onOpenCustomizer}
            className="flex items-center gap-1.5 px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded transition-colors whitespace-nowrap"
            title="Appearance → Customize → Dr Fayyaz Website Details"
          >
            <Sliders className="w-3.5 h-3.5 text-teal-400" />
            <span>Theme Customizer</span>
          </button>

          <button
            onClick={onOpenGuide}
            className="flex items-center gap-1.5 px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded transition-colors whitespace-nowrap"
            title="View WordPress Setup & Launch Guide"
          >
            <BookOpen className="w-3.5 h-3.5 text-sky-400" />
            <span>Setup Guide</span>
          </button>

          <button
            onClick={handleDownloadZip}
            disabled={downloading}
            className="flex items-center gap-1.5 px-3 py-1 bg-teal-600 hover:bg-teal-500 text-white font-medium rounded transition-colors whitespace-nowrap shadow-sm disabled:opacity-50"
            title="Download the ZIP package dr-fayyaz-urology-wordpress-theme-updated.zip"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{downloadSuccess ? 'Downloaded!' : downloading ? 'Generating ZIP...' : 'Download Theme ZIP'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
