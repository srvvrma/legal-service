import { Award, Bookmark, Briefcase, Calendar, CheckCircle2, FileText, Globe, GraduationCap, MapPin, Phone, Scale, ShieldCheck, Star, UserCheck } from "lucide-react";
import React, { useState } from "react";
import { Link, useParams } from "react-router";
import { ConsultationModal } from "../components/lawyer/ConsultationModal";
import { LawyerCard } from "../components/lawyer/LawyerCard";
import { Button } from "../components/ui/Button";
import { RatingDisplay } from "../components/ui/RatingDisplay";
import { VerificationBadge } from "../components/ui/VerificationBadge";
import { useSavedLawyers } from "../context/SavedLawyersContext";
import { LAWYERS } from "../data/lawyers";
import { Lawyer } from "../types/lawyer";

export default function LawyerDetailPage() {
  const { id } = useParams();
  const lawyer = LAWYERS.find((l) => l.id === id) || LAWYERS[0];
  const { isLawyerSaved, toggleSaveLawyer } = useSavedLawyers();
  const isSaved = isLawyerSaved(lawyer.id);

  const [activeTab, setActiveTab] = useState<"overview" | "matters" | "credentials" | "reviews">("overview");
  const [isConsultationModalOpen, setIsConsultationModalOpen] = useState(false);
  const [similarConsultationLawyer, setSimilarConsultationLawyer] = useState<Lawyer | null>(null);

  const similarLawyers = LAWYERS.filter(
    (l) => l.id !== lawyer.id && l.primaryPracticeArea === lawyer.primaryPracticeArea
  ).slice(0, 3);

  const handleBookConsultation = () => {
    setSimilarConsultationLawyer(lawyer);
    setIsConsultationModalOpen(true);
  };

  return (
    <div className="space-y-10 pb-16">
      {/* 1. ATTORNEY PROFILE HERO BANNER */}
      <section className="bg-slate-900 text-white py-12 px-4 sm:px-6 lg:px-8 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="flex flex-col sm:flex-row items-start gap-6">
            <div className="relative shrink-0">
              <img
                src={lawyer.portrait}
                alt={lawyer.name}
                className="w-28 h-28 sm:w-36 sm:h-36 rounded-2xl object-cover border-2 border-slate-700 shadow-2xl"
              />
              {lawyer.verified && (
                <span className="absolute -bottom-2 -right-2 bg-emerald-500 text-white p-1 rounded-full ring-4 ring-slate-900">
                  <CheckCircle2 className="w-5 h-5 fill-emerald-500 text-white" />
                </span>
              )}
            </div>

            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <VerificationBadge />
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider bg-slate-800 px-2.5 py-0.5 rounded-full border border-slate-700">
                  {lawyer.primaryPracticeArea}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                {lawyer.name}
              </h1>

              <p className="text-slate-300 text-sm font-semibold">{lawyer.title}</p>
              <p className="text-blue-400 text-sm font-bold">{lawyer.firm}</p>

              <div className="pt-2 flex flex-wrap items-center gap-4 text-xs text-slate-300">
                <span className="flex items-center gap-1.5 font-semibold">
                  <MapPin className="w-4 h-4 text-blue-400" />
                  {lawyer.location}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1.5 font-bold">
                  <Briefcase className="w-4 h-4 text-blue-400" />
                  {lawyer.yearsExperience} Years Experience
                </span>
                <span>•</span>
                <RatingDisplay rating={lawyer.rating} reviewCount={lawyer.reviewCount} />
              </div>
            </div>
          </div>

          {/* Top Header Actions */}
          <div className="flex flex-row sm:flex-col items-center sm:items-end gap-3 w-full md:w-auto">
            <button
              onClick={() => toggleSaveLawyer(lawyer.id)}
              className={cn(
                "p-3 rounded-xl border transition-all cursor-pointer flex items-center gap-2 text-xs font-bold w-full sm:w-auto justify-center",
                isSaved
                  ? "bg-blue-600 border-blue-600 text-white"
                  : "bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700"
              )}
            >
              <Bookmark className={cn("w-4 h-4", isSaved ? "fill-white" : "")} />
              <span>{isSaved ? "Bookmarked Attorney" : "Bookmark Profile"}</span>
            </button>

            <Button
              variant="primary"
              size="md"
              className="w-full sm:w-auto justify-center font-bold rounded-xl shadow-lg"
              onClick={handleBookConsultation}
            >
              <Calendar className="w-4 h-4" />
              <span>Schedule Strategy Session</span>
            </Button>
          </div>
        </div>
      </section>

      {/* 2. MAIN LAYOUT: DETAILS TABS + SIDEBAR BOOKING WIDGET */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Main Left Content Tabs */}
          <div className="lg:col-span-2 space-y-6">
            {/* Tab Navigation Controls */}
            <div className="flex border-b border-slate-200 gap-2 overflow-x-auto pb-1">
              {[
                { id: "overview", label: "Biography & Focus" },
                { id: "matters", label: `Representative Matters (${lawyer.representativeMatters.length})` },
                { id: "credentials", label: "Bar & Education" },
                { id: "reviews", label: `Client Reviews (${lawyer.reviewCount})` },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={cn(
                    "px-4 py-2.5 text-xs font-extrabold rounded-t-xl transition-all cursor-pointer whitespace-nowrap border-b-2",
                    activeTab === tab.id
                      ? "border-blue-600 text-blue-600 bg-blue-50/50"
                      : "border-transparent text-slate-500 hover:text-slate-900 hover:bg-slate-100"
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* TAB 1: OVERVIEW */}
            {activeTab === "overview" && (
              <div className="space-y-6 animate-in fade-in-50">
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-4">
                  <h3 className="text-xl font-extrabold text-slate-900 tracking-tight">Professional Biography</h3>
                  <p className="text-slate-700 text-sm leading-relaxed whitespace-pre-line font-normal">
                    {lawyer.biography}
                  </p>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-4">
                  <h3 className="text-xl font-extrabold text-slate-900 tracking-tight">Core Practice Specializations</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {lawyer.specializations.map((spec) => (
                      <div key={spec} className="flex items-center gap-2.5 bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs font-bold text-slate-800">
                        <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                        <span>{spec}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: REPRESENTATIVE MATTERS */}
            {activeTab === "matters" && (
              <div className="space-y-4 animate-in fade-in-50">
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-4">
                  <h3 className="text-xl font-extrabold text-slate-900 tracking-tight">Representative Transactions & Cases</h3>
                  <div className="space-y-4">
                    {lawyer.representativeMatters.map((matter, idx) => (
                      <div key={idx} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                        <div className="flex items-center justify-between">
                          <h4 className="font-extrabold text-slate-900 text-sm">{matter.title}</h4>
                          {matter.year && <span className="text-[11px] font-bold text-blue-600 bg-blue-100 px-2 py-0.5 rounded-md">{matter.year}</span>}
                        </div>
                        <p className="text-slate-600 text-xs leading-relaxed">{matter.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: CREDENTIALS */}
            {activeTab === "credentials" && (
              <div className="space-y-6 animate-in fade-in-50">
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-4">
                  <h3 className="text-xl font-extrabold text-slate-900 tracking-tight">Bar Admissions</h3>
                  <div className="space-y-2">
                    {lawyer.barAdmissions.map((bar) => (
                      <div key={bar} className="flex items-center gap-2.5 text-xs font-bold text-slate-800 bg-slate-50 p-3 rounded-xl border border-slate-200">
                        <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>{bar}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-4">
                  <h3 className="text-xl font-extrabold text-slate-900 tracking-tight">Education & Law Degrees</h3>
                  <div className="space-y-2">
                    {lawyer.education.map((edu) => (
                      <div key={edu} className="flex items-center gap-2.5 text-xs font-bold text-slate-800 bg-slate-50 p-3 rounded-xl border border-slate-200">
                        <GraduationCap className="w-4 h-4 text-blue-600 shrink-0" />
                        <span>{edu}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-4">
                  <h3 className="text-xl font-extrabold text-slate-900 tracking-tight">Professional Associations & Memberships</h3>
                  <div className="space-y-2">
                    {lawyer.memberships.map((mem) => (
                      <div key={mem} className="flex items-center gap-2.5 text-xs font-bold text-slate-800 bg-slate-50 p-3 rounded-xl border border-slate-200">
                        <Award className="w-4 h-4 text-amber-500 shrink-0" />
                        <span>{mem}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 4: CLIENT REVIEWS */}
            {activeTab === "reviews" && (
              <div className="space-y-4 animate-in fade-in-50">
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-6">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                    <div>
                      <h3 className="text-xl font-extrabold text-slate-900">Verified Client Reviews</h3>
                      <p className="text-xs text-slate-500 mt-0.5">Feedback from corporate clients and private consultations</p>
                    </div>
                    <RatingDisplay rating={lawyer.rating} reviewCount={lawyer.reviewCount} size="md" />
                  </div>

                  <div className="space-y-4">
                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-slate-900 text-xs">Corporate Client</span>
                          <span className="text-[10px] bg-emerald-100 text-emerald-800 font-extrabold px-2 py-0.5 rounded-full">Verified Client</span>
                        </div>
                        <span className="text-[10px] text-slate-400">Jan 2026</span>
                      </div>
                      <p className="text-slate-700 text-xs italic leading-relaxed">
                        "{lawyer.name} provided exceptional clarity during our Series B deal negotiations. Highly thorough, precise, and strategic."
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right Sidebar Booking Widget */}
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-lg space-y-5 sticky top-20">
              <div className="space-y-1 pb-4 border-b border-slate-200">
                <h4 className="text-lg font-extrabold text-slate-900">Book Strategy Consultation</h4>
                <p className="text-xs text-slate-500">Schedule a confidential legal strategy session</p>
              </div>

              <div className="space-y-3 text-xs text-slate-700 font-semibold">
                <div className="flex items-center justify-between p-2.5 bg-slate-50 rounded-xl border border-slate-200">
                  <span>Current Availability:</span>
                  <span className="text-emerald-700 font-extrabold bg-emerald-100 px-2 py-0.5 rounded-md">{lawyer.availability}</span>
                </div>

                <div className="space-y-1.5 pt-1">
                  <span className="block text-slate-500 font-bold uppercase tracking-wider text-[10px]">Available Consultation Formats:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {lawyer.consultationTypes.map((ct) => (
                      <span key={ct} className="bg-blue-50 text-blue-700 border border-blue-100 text-[11px] font-bold px-2.5 py-1 rounded-lg">
                        {ct}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <Button
                variant="primary"
                size="md"
                className="w-full justify-center font-bold rounded-xl shadow-md py-3"
                onClick={handleBookConsultation}
              >
                <Calendar className="w-4 h-4" />
                <span>Request Consultation</span>
              </Button>

              <div className="pt-2 text-[11px] text-slate-500 text-center flex items-center justify-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-slate-400" />
                <span>Protected by Attorney-Client Privilege</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. SIMILAR RECOMMENDED ATTORNEYS */}
      {similarLawyers.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 pt-10 border-t border-slate-200">
          <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            Similar Counsel in {lawyer.primaryPracticeArea}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {similarLawyers.map((l) => (
              <LawyerCard
                key={l.id}
                lawyer={l}
                onBookConsultation={(law) => {
                  setSimilarConsultationLawyer(law);
                  setIsConsultationModalOpen(true);
                }}
              />
            ))}
          </div>
        </section>
      )}

      {/* Consultation Modal */}
      <ConsultationModal
        isOpen={isConsultationModalOpen}
        onClose={() => setIsConsultationModalOpen(false)}
        selectedLawyer={similarConsultationLawyer || lawyer}
      />
    </div>
  );
}
