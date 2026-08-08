import { ArrowLeft, ArrowRight, CheckCircle2, ChevronDown, HelpCircle, Scale, ShieldCheck } from "lucide-react";
import React, { useState } from "react";
import { Link, useParams } from "react-router";
import { ConsultationModal } from "../components/lawyer/ConsultationModal";
import { LawyerCard } from "../components/lawyer/LawyerCard";
import { Button } from "../components/ui/Button";
import { LAWYERS } from "../data/lawyers";
import { PRACTICE_AREAS } from "../data/practiceAreas";
import { Lawyer } from "../types/lawyer";

export default function PracticeAreaDetailPage() {
  const { id } = useParams();
  const practiceArea = PRACTICE_AREAS.find((pa) => pa.slug === id || pa.id === id) || PRACTICE_AREAS[0];

  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [selectedLawyer, setSelectedLawyer] = useState<Lawyer | null>(null);
  const [isConsultationModalOpen, setIsConsultationModalOpen] = useState(false);

  const relevantLawyers = LAWYERS.filter(
    (l) => l.primaryPracticeArea === practiceArea.title || l.practiceAreas.includes(practiceArea.title)
  );

  const handleBookConsultation = (lawyer?: Lawyer) => {
    setSelectedLawyer(lawyer || relevantLawyers[0] || LAWYERS[0]);
    setIsConsultationModalOpen(true);
  };

  const faqs = [
    {
      q: `What types of legal matters fall under ${practiceArea.title}?`,
      a: `${practiceArea.title} encompasses ${practiceArea.shortDescription} Common matters include ${practiceArea.commonIssues.slice(0, 3).join(", ")}.`,
    },
    {
      q: "How does the initial consultation work?",
      a: "During your 30-minute initial consultation, the attorney reviews your document or legal scenario, assesses regulatory risk, outlines strategic options, and provides a clear fee/retainer proposal.",
    },
    {
      q: "Are consultations covered by Attorney-Client Privilege?",
      a: "Yes. All preliminary strategy sessions and document transmissions on Counsel are protected under strict legal confidentiality standards.",
    },
  ];

  return (
    <div className="space-y-12 pb-16">
      {/* Hero Header */}
      <section className="bg-slate-900 text-white py-14 px-4 sm:px-6 lg:px-8 border-b border-slate-800">
        <div className="max-w-7xl mx-auto space-y-6">
          <Link
            to="/practice-areas"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Practice Areas</span>
          </Link>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <span className="text-xs font-extrabold uppercase tracking-wider text-blue-400 bg-blue-400/10 px-3 py-1 rounded-full border border-blue-400/20">
                {practiceArea.category}
              </span>
              <h1 className="text-4xl font-extrabold tracking-tight text-white">
                {practiceArea.title}
              </h1>
              <p className="text-slate-300 text-base leading-relaxed">
                {practiceArea.shortDescription}
              </p>
            </div>

            <Button
              variant="primary"
              size="lg"
              className="font-extrabold rounded-xl shrink-0"
              onClick={() => handleBookConsultation()}
            >
              Consult Practice Attorney
            </Button>
          </div>
        </div>
      </section>

      {/* Main Content Body */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Overview & Common Legal Issues */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-2xs space-y-4">
            <h3 className="text-xl font-extrabold text-slate-900 tracking-tight">Practice Group Overview</h3>
            <p className="text-slate-700 text-sm leading-relaxed whitespace-pre-line">
              {practiceArea.fullOverview}
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-2xs space-y-4">
            <h3 className="text-xl font-extrabold text-slate-900 tracking-tight">Common Legal Matters Handled</h3>
            <div className="space-y-2.5">
              {practiceArea.commonIssues.map((issue, idx) => (
                <div key={idx} className="flex items-start gap-2.5 bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs font-bold text-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <span>{issue}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Typical Legal Services Provided */}
        <div className="bg-slate-100 p-8 rounded-3xl border border-slate-200 space-y-6">
          <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight text-center sm:text-left">
            Core Legal Services Included
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {practiceArea.typicalServices.map((service, idx) => (
              <div key={idx} className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-2xs flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 font-bold flex items-center justify-center shrink-0">
                  <Scale className="w-4 h-4" />
                </div>
                <span className="font-bold text-xs text-slate-900">{service}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recommended Attorneys Section */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              Verified Attorneys in {practiceArea.title}
            </h3>
            <Link to={`/lawyers?practiceArea=${encodeURIComponent(practiceArea.title)}`} className="text-xs font-bold text-blue-600 hover:text-blue-700">
              View All ({relevantLawyers.length})
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {relevantLawyers.map((lawyer) => (
              <LawyerCard
                key={lawyer.id}
                lawyer={lawyer}
                onBookConsultation={handleBookConsultation}
              />
            ))}
          </div>
        </div>

        {/* Practice FAQ Section */}
        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-2xs space-y-6 max-w-4xl mx-auto">
          <div className="flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-blue-600" />
            <h3 className="text-xl font-extrabold text-slate-900">Frequently Asked Questions</h3>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={idx} className="border border-slate-200 rounded-xl overflow-hidden">
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full p-4 text-left font-extrabold text-slate-900 text-sm flex items-center justify-between bg-slate-50 hover:bg-slate-100 transition-colors cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? "rotate-180 text-blue-600" : ""}`} />
                  </button>
                  {isOpen && (
                    <div className="p-4 text-xs text-slate-600 bg-white leading-relaxed border-t border-slate-200">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Consultation Modal */}
      <ConsultationModal
        isOpen={isConsultationModalOpen}
        onClose={() => setIsConsultationModalOpen(false)}
        selectedLawyer={selectedLawyer}
      />
    </div>
  );
}
