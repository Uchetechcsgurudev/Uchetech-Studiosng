import React from 'react';
import { FileText, Download, CheckCircle2, ShieldCheck, ArrowRight, ExternalLink } from 'lucide-react';
import { SEO } from '../components/SEO';

export const AuditReportPage = () => {
  const handleDirectDownload = () => {
    // Triggers direct browser download
    const link = document.createElement('a');
    link.href = '/api/download-audit-pdf';
    link.setAttribute('download', 'Uchetech_Studios_SEO_Audit_Report.pdf');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="bg-white min-h-screen pt-32 pb-24 text-gray-900">
      <SEO 
        title="SEO & Website Implementation Audit Report | Uchetech Studios"
        description="Download the official Uchetech Studios SEO and Website Implementation Audit Report (PDF). Complete analysis of 24 pages, JSON-LD schemas, and ranking recommendations."
        url="https://www.uchetechstudiosng.com.ng/audit-report"
      />

      <div className="container mx-auto px-6 max-w-4xl">
        <div className="bg-brand-dark text-white rounded-3xl p-8 md:p-12 shadow-2xl border border-white/10 relative overflow-hidden mb-12">
          <div className="absolute top-0 right-0 w-96 h-96 bg-brand-red/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/15 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-brand-red mb-6">
            <ShieldCheck size={14} /> Official Technical Document
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight text-white mb-6">
            SEO & Website Implementation Audit Report
          </h1>

          <p className="text-gray-300 text-base md:text-lg leading-relaxed mb-8 max-w-2xl">
            A comprehensive, 4-page verification audit analyzing all 24 landing pages, JSON-LD Schema.org rich markup, crawl architecture, and local Abuja ranking signals.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={handleDirectDownload}
              className="inline-flex items-center justify-center gap-3 bg-brand-red text-white px-8 py-4 rounded-xl font-bold uppercase tracking-wider text-sm hover:bg-white hover:text-brand-dark transition-all shadow-lg shadow-brand-red/30 cursor-pointer active:scale-95"
            >
              <Download size={18} /> Download Audit PDF Now
            </button>

            <a
              href="/Uchetech_Studios_SEO_Audit.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-white/10 text-white border border-white/20 px-8 py-4 rounded-xl font-bold uppercase tracking-wider text-sm hover:bg-white/20 transition-all"
            >
              <ExternalLink size={18} /> Open PDF in Tab
            </a>
          </div>
        </div>

        {/* Audit Details */}
        <div className="bg-gray-50 border border-gray-200 rounded-3xl p-8 md:p-10 mb-12">
          <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <FileText size={20} className="text-brand-red" /> Document Specifications
          </h2>

          <div className="grid sm:grid-cols-2 gap-6 text-sm">
            <div className="bg-white p-5 rounded-2xl border border-gray-200/80">
              <span className="text-gray-500 block text-xs uppercase font-bold mb-1">Target Entity</span>
              <span className="font-bold text-gray-900">Uchetech Studios (Abuja, Nigeria)</span>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-gray-200/80">
              <span className="text-gray-500 block text-xs uppercase font-bold mb-1">Verification Score</span>
              <span className="font-bold text-emerald-600">98.5% (Production Grade - Rich Schema)</span>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-gray-200/80">
              <span className="text-gray-500 block text-xs uppercase font-bold mb-1">Pages Audited</span>
              <span className="font-bold text-gray-900">24 Unique Landing URLs</span>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-gray-200/80">
              <span className="text-gray-500 block text-xs uppercase font-bold mb-1">File Format</span>
              <span className="font-bold text-gray-900">Standard A4 Printable PDF Document</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
