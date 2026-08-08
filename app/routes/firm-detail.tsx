import { ArrowLeft, Building2, CheckCircle2, FileText, Globe, GraduationCap, MapPin, Scale, ShieldCheck, Users } from "lucide-react";
import React, { useState } from "react";
import { Link, useParams } from "react-router";
import { ConsultationModal } from "../components/lawyer/ConsultationModal";
import { LawyerCard } from "../components/lawyer/LawyerCard";
import { Button } from "../components/ui/Button";
import { RatingDisplay } from "../components/ui/RatingDisplay";
import { LAW_FIRMS } from "../data/firms";
import { LAWYERS } from "../data/lawyers";
import { Lawyer } from "../types/lawyer";

export default function FirmDetailPage() {
  const { id } = useParams();
  const firm = LAW_FIRMS.find((f) => f.id === id) || LAW_FIRMS[0];

  const firmLawyers = LAWYERS.filter(
    (l) => l.firmId === firm.id || l.firm.toLowerCase().includes(firm.name.toLowerCase().split(" ")[0])
  );

  const [selectedLawyer, setSelectedLawyer] = useState<Lawyer | null>(null);
  const [modalMode, setModalMode] = useState<"lawyer" | "firm">("firm");
  const [isConsultationModalOpen, setIsConsultationModalOpen] = useState(false);

  const handleBookConsultation = (lawyer: Lawyer) => {
    setSelectedLawyer(lawyer);
    setModalMode("lawyer");
    setIsConsultationModalOpen(true);
  };

  const handleRetainFirm = () => {
    setSelectedLawyer(null);
    setModalMode("firm");
    setIsConsultationModalOpen(true);
  };

  return (
    <div className="space-y-12 pb-16">
      {/* Firm Hero Header Banner */}
      <section className="bg-[#0a0e17] text-white py-12 px-4 sm:px-6 lg:px-8 border-b border-slate-800 relative overflow-hidden">
        <div className="max-w-7xl mx-auto space-y-6 relative z-10">
          <Link
            to="/firms"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Law Firms</span>
          </Link>

          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div className="flex flex-col sm:flex-row items-start gap-6">
              <img
                src={firm.logoUrl}
                alt={firm.name}
                className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl object-cover border-2 border-slate-700 shadow-2xl shrink-0"
              />

              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-amber-300 bg-amber-950/60 px-2.5 py-0.5 rounded-full border border-amber-800/60">
                    Institutional Practice
                  </span>
                  {firm.verified && (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-400">
                      <CheckCircle2 className="w-4 h-4 fill-emerald-400 text-[#0a0e17]" /> Verified Law Firm
                    </span>
                  )}
                </div>

                <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  {firm.name}
                </h1>

                <p className="text-slate-300 text-sm font-semibold max-w-2xl">{firm.tagline}</p>

                <div className="pt-2 flex flex-wrap items-center gap-4 text-xs text-slate-300">
                  <span className="flex items-center gap-1.5 font-semibold">
                    <MapPin className="w-4 h-4 text-amber-400" />
                    HQ: {firm.headquarters}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1.5 font-bold">
                    <Users className="w-4 h-4 text-amber-400" />
                    {firm.lawyerCount}+ Practitioners
                  </span>
                  <span>•</span>
                  <span>Estd. {firm.foundedYear}</span>
                  <span>•</span>
                  <RatingDisplay rating={firm.rating} reviewCount={firm.reviewCount} />
                </div>
              </div>
            </div>

            {/* Firm Action Buttons: Retain Firm vs Visit Website */}
            <div className="flex flex-col sm:flex-row md:flex-col gap-3 w-full md:w-auto">
              <Button
                variant="amber"
                size="md"
                className="w-full justify-center text-xs font-extrabold shadow-lg"
                onClick={handleRetainFirm}
              >
                <Building2 className="w-4 h-4" />
                <span>Retain Law Firm / Submit RFP</span>
              </Button>

              <a
                href={firm.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full"
              >
                <Button variant="outline" size="md" className="w-full justify-center text-xs font-bold">
                  <Globe className="w-4 h-4 text-[#d97706]" />
                  <span>Visit Official Website</span>
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Firm Overview & Offices */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-white p-8 rounded-2xl border border-slate-200 shadow-2xs space-y-4">
            <h3 className="text-2xl font-extrabold text-[#0a0e17] tracking-tight">About the Firm</h3>
            <p className="text-slate-700 text-sm leading-relaxed whitespace-pre-line font-normal">
              {firm.description}
            </p>
          </div>

          <div className="space-y-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-4">
              <h4 className="text-lg font-extrabold text-[#0a0e17]">Global Offices</h4>
              <div className="flex flex-wrap gap-2">
                {firm.offices.map((office) => (
                  <span
                    key={office}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-800 bg-slate-100 px-3 py-1.5 rounded-xl border border-slate-200"
                  >
                    <Building2 className="w-3.5 h-3.5 text-[#d97706]" />
                    {office}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-4">
              <h4 className="text-lg font-extrabold text-[#0a0e17]">Primary Practice Groups</h4>
              <div className="space-y-2">
                {firm.specialties.map((spec) => (
                  <div
                    key={spec}
                    className="flex items-center gap-2 text-xs font-bold text-slate-800 bg-slate-50 p-2.5 rounded-xl border border-slate-200"
                  >
                    <Scale className="w-4 h-4 text-[#d97706] shrink-0" />
                    <span>{spec}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Affiliated Lawyers Working at Firm */}
        <div className="space-y-6 pt-4 border-t border-slate-200">
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-extrabold text-[#0a0e17] tracking-tight">
              Featured Partners & Counsel at {firm.name}
            </h3>
            <span className="text-xs font-bold text-slate-500">
              {firmLawyers.length} Verified Profile{firmLawyers.length === 1 ? "" : "s"}
            </span>
          </div>

          {firmLawyers.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {firmLawyers.map((lawyer) => (
                <LawyerCard
                  key={lawyer.id}
                  lawyer={lawyer}
                  onBookConsultation={handleBookConsultation}
                />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-2xl p-8 text-center text-slate-500 text-sm border border-slate-200">
              No individual attorney profiles currently mapped for this law firm.
            </div>
          )}
        </div>
      </div>

      {/* Consultation & Retainer Request Modal */}
      <ConsultationModal
        isOpen={isConsultationModalOpen}
        onClose={() => setIsConsultationModalOpen(false)}
        selectedLawyer={selectedLawyer}
        selectedFirm={firm}
        initialMode={modalMode}
      />
    </div>
  );
}
