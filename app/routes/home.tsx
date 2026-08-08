import { ArrowRight, Award, Briefcase, Building2, CheckCircle2, FileCheck, Gavel, Globe, MapPin, PlaneTakeoff, Scale, Search, ShieldCheck, Star, User, UserCheck, Users } from "lucide-react";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router";
import { FirmCard } from "../components/firm/FirmCard";
import { ConsultationModal } from "../components/lawyer/ConsultationModal";
import { LawyerCard } from "../components/lawyer/LawyerCard";
import { PracticeAreaCard } from "../components/practice/PracticeAreaCard";
import { Button } from "../components/ui/Button";
import { CustomSelect } from "../components/ui/CustomSelect";
import { LAW_FIRMS } from "../data/firms";
import { LAWYERS } from "../data/lawyers";
import { PRACTICE_AREAS } from "../data/practiceAreas";
import { Lawyer } from "../types/lawyer";

export default function HomePage() {
  const navigate = useNavigate();
  const [searchIntent, setSearchIntent] = useState<"lawyers" | "firms">("lawyers");
  
  // Spotlight category tab state (defaults to Immigration & Global Mobility)
  const [spotlightCategory, setSpotlightCategory] = useState<string>("Immigration & Mobility");

  // Lawyer search states
  const [selectedPractice, setSelectedPractice] = useState("all");
  const [selectedLocation, setSelectedLocation] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  // Firm search states
  const [selectedFirmLocation, setSelectedFirmLocation] = useState("all");
  const [selectedFirmSpecialty, setSelectedFirmSpecialty] = useState("all");
  const [firmSearchQuery, setFirmSearchQuery] = useState("");

  const [selectedConsultationLawyer, setSelectedConsultationLawyer] = useState<Lawyer | null>(null);
  const [isConsultationModalOpen, setIsConsultationModalOpen] = useState(false);

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchIntent === "lawyers") {
      const params = new URLSearchParams();
      if (selectedPractice !== "all") params.set("practiceArea", selectedPractice);
      if (selectedLocation !== "all") params.set("location", selectedLocation);
      if (searchQuery.trim()) params.set("q", searchQuery.trim());
      navigate(`/lawyers?${params.toString()}`);
    } else {
      const params = new URLSearchParams();
      if (selectedFirmLocation !== "all") params.set("location", selectedFirmLocation);
      if (selectedFirmSpecialty !== "all") params.set("specialty", selectedFirmSpecialty);
      if (firmSearchQuery.trim()) params.set("q", firmSearchQuery.trim());
      navigate(`/firms?${params.toString()}`);
    }
  };

  const handleBookConsultation = (lawyer: Lawyer) => {
    setSelectedConsultationLawyer(lawyer);
    setIsConsultationModalOpen(true);
  };

  const practiceAreaOptions = [
    { value: "all", label: "All Practice Areas" },
    ...PRACTICE_AREAS.map((pa) => ({ value: pa.title, label: pa.title })),
  ];

  const locationOptions = [
    { value: "all", label: "All Locations (US, UK, EU)" },
    { value: "New York", label: "New York, US" },
    { value: "London", label: "London, UK" },
    { value: "San Francisco", label: "San Francisco, US" },
    { value: "Chicago", label: "Chicago, US" },
    { value: "Amsterdam", label: "Amsterdam, NL" },
    { value: "Lisbon", label: "Lisbon, PT" },
  ];

  const firmSpecialtyOptions = [
    { value: "all", label: "All Firm Specializations" },
    { value: "Corporate & Commercial", label: "Corporate & Commercial" },
    { value: "Litigation & Dispute Resolution", label: "Litigation & Dispute Resolution" },
    { value: "Technology & Data Privacy", label: "Technology & Data Privacy" },
    { value: "Intellectual Property", label: "Intellectual Property" },
    { value: "Real Estate & Property", label: "Real Estate & Property" },
    { value: "Employment & Labor", label: "Employment & Labor" },
  ];

  const featuredLawyers = LAWYERS.slice(0, 6);
  const featuredFirms = LAW_FIRMS.slice(0, 4);

  // Filter attorneys for the high-demand spotlight section
  const spotlightLawyers = LAWYERS.filter(
    (l) => l.primaryPracticeArea === spotlightCategory || l.practiceAreas.includes(spotlightCategory)
  );

  return (
    <div className="space-y-16 pb-16">
      {/* 1. HERO 2-COLUMN SPLIT SECTION */}
      <section className="bg-[#3A2024] text-white relative pt-10 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden border-b-2 border-[#B4976B]">
        <div className="absolute inset-0 z-0 opacity-15 bg-[radial-gradient(#B4976B_1px,transparent_1px)] [background-size:28px_28px]" />

        <div className="relative z-10 max-w-7xl mx-auto space-y-8">
          {/* CLEAN BALANCED 2-COLUMN GRID GAP */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            
            {/* LEFT COLUMN: EDITORIAL HEADLINE & PRACTITIONER CARD PUSHED LOWER BY 40px (mt-10) */}
            <div className="lg:col-span-6 space-y-4 text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#B4976B]/15 border border-[#B4976B]/30 text-[#B4976B] text-xs font-bold uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4 text-[#B4976B]" />
                <span>Bar-Verified Legal Discovery Platform</span>
              </div>

              {/* CLEAN ULTRA-EXECUTIVE HEADLINE */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
                <span className="block font-extrabold">
                  The right legal <span className="text-[#B4976B]">expertise,</span>
                </span>
                <span className="text-[#F7F4EF]/90 block mt-1">
                  when it matters.
                </span>
              </h1>

              {/* CONCISE & PUNCHY REDUCED INTRO PARAGRAPH */}
              <p className="text-[#F7F4EF]/90 text-sm sm:text-base font-normal leading-relaxed max-w-md">
                Access verified senior attorneys and institutional law firms across US, UK, and EU jurisdictions.
              </p>

              {/* PRACTITIONER CARD PUSHED DOWN BY EXACTLY 40px (mt-10) */}
              <div className="mt-10 bg-[#2b171a]/95 backdrop-blur-md rounded-2xl border border-[#B4976B] ring-1 ring-[#B4976B]/30 p-5 shadow-2xl space-y-4 relative overflow-hidden group hover:border-[#E2C799] transition-all duration-300">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#B4976B] text-[#3A2024] flex items-center justify-center font-bold shadow-lg shadow-[#B4976B]/30 shrink-0">
                    <UserCheck className="w-5 h-5 text-[#3A2024]" />
                  </div>

                  <div className="space-y-1 min-w-0 flex-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold text-[#B4976B] uppercase tracking-wider">
                        Practitioner Portal
                      </span>
                      <span className="text-[10px] font-bold bg-[#B4976B]/15 text-[#B4976B] px-2 py-0.5 rounded-md border border-[#B4976B]/30">
                        Bar Roll Verification
                      </span>
                    </div>

                    <h4 className="text-lg font-extrabold text-white tracking-tight">
                      Are You a Licensed Attorney or Partner?
                    </h4>

                    <p className="text-xs text-slate-300 leading-relaxed">
                      Apply for Counsel verification. Expand your practice with direct client strategy bookings and corporate RFP submissions.
                    </p>
                  </div>
                </div>

                {/* CTA Button */}
                <div className="pt-1">
                  <Link to="/join" className="block w-full">
                    <Button variant="brass" size="md" className="w-full justify-center font-black rounded-xl text-xs py-2.5 shadow-xl group-hover:bg-[#E2C799] transition-all">
                      <span>Apply to Join Network</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: SEARCH CONTAINER WITH METRICS PUSHED 20px LOWER & SPREAD WIDER (-mx-20 pt-7) */}
            <div className="lg:col-span-6 space-y-4 max-w-md ml-auto lg:mr-10 w-full -mt-2">
              {/* CLEAR CLIENT SEARCH INTENT HEADER */}
              <div className="text-center sm:text-left space-y-1">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#B4976B]">
                  Client Legal Search
                </span>
                <h3 className="text-2xl font-extrabold text-white tracking-tight">
                  Find Counsel or Retain a Law Firm
                </h3>
              </div>

              {/* INTENT SWITCHER TABS */}
              <div className="bg-[#2b171a] p-1.5 rounded-2xl border border-[#7A4148]/60 grid grid-cols-2 gap-2 shadow-lg">
                <button
                  type="button"
                  onClick={() => setSearchIntent("lawyers")}
                  className={`py-3 px-4 rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer text-sm sm:text-base font-black ${
                    searchIntent === "lawyers"
                      ? "bg-[#B4976B] text-[#3A2024] shadow-md"
                      : "text-slate-200 hover:text-white hover:bg-[#7A4148]/50"
                  }`}
                >
                  <User className="w-4 h-4" />
                  <span>Find Lawyer</span>
                </button>

                <button
                  type="button"
                  onClick={() => setSearchIntent("firms")}
                  className={`py-3 px-4 rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer text-sm sm:text-base font-black ${
                    searchIntent === "firms"
                      ? "bg-[#B4976B] text-[#3A2024] shadow-md"
                      : "text-slate-200 hover:text-white hover:bg-[#7A4148]/50"
                  }`}
                >
                  <Building2 className="w-4 h-4" />
                  <span>Retain Law Firm</span>
                </button>
              </div>

              {/* HERO SEARCH FORM CARD */}
              <div className="bg-white rounded-2xl p-5 shadow-2xl border border-[#DCD5C3] text-[#3A2024] text-left">
                <form onSubmit={handleHeroSearch} className="space-y-3.5">
                  {searchIntent === "lawyers" ? (
                    /* LAWYER SEARCH FORM */
                    <div className="space-y-3.5">
                      <div className="space-y-0.5 border-b border-[#F0EAD9] pb-2">
                        <h4 className="font-extrabold text-sm text-[#3A2024]">Search Verified Attorneys</h4>
                        <p className="text-[11px] text-slate-500">Filter by legal specialization and jurisdiction</p>
                      </div>

                      <div className="space-y-2.5">
                        <CustomSelect
                          label="Practice Area"
                          icon={Scale}
                          options={practiceAreaOptions}
                          value={selectedPractice}
                          onChange={setSelectedPractice}
                        />

                        <CustomSelect
                          label="Jurisdiction / Location"
                          icon={MapPin}
                          options={locationOptions}
                          value={selectedLocation}
                          onChange={setSelectedLocation}
                        />

                        <div>
                          <label className="block text-[10px] font-bold text-[#7A4148] uppercase tracking-wider mb-1">
                            Keywords / Name
                          </label>
                          <div className="relative flex items-center">
                            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 pointer-events-none" />
                            <input
                              type="text"
                              value={searchQuery}
                              onChange={(e) => setSearchQuery(e.target.value)}
                              placeholder="e.g. Eleanor Vance, GDPR, M&A..."
                              className="w-full bg-[#F7F4EF] hover:bg-white text-[#3A2024] text-xs font-semibold rounded-xl pl-9 pr-3 py-2 border border-[#DCD5C3] focus:outline-none focus:ring-2 focus:ring-[#3A2024] transition-all placeholder:text-slate-400"
                            />
                          </div>
                        </div>
                      </div>

                      <Button
                        type="submit"
                        variant="brass"
                        size="sm"
                        className="w-full justify-center font-extrabold rounded-xl py-2.5 shadow-md text-sm"
                      >
                        <Search className="w-4 h-4" />
                        <span>Search Lawyers Now</span>
                      </Button>
                    </div>
                  ) : (
                    /* LAW FIRM SEARCH FORM */
                    <div className="space-y-3.5">
                      <div className="space-y-0.5 border-b border-[#F0EAD9] pb-2">
                        <h4 className="font-extrabold text-sm text-[#3A2024]">Retain Institutional Law Firms</h4>
                        <p className="text-[11px] text-slate-500">Filter by global headquarters and core practice groups</p>
                      </div>

                      <div className="space-y-2.5">
                        <CustomSelect
                          label="Headquarters / Office"
                          icon={MapPin}
                          options={locationOptions}
                          value={selectedFirmLocation}
                          onChange={setSelectedFirmLocation}
                        />

                        <CustomSelect
                          label="Firm Specialization"
                          icon={Building2}
                          options={firmSpecialtyOptions}
                          value={selectedFirmSpecialty}
                          onChange={setSelectedFirmSpecialty}
                        />

                        <div>
                          <label className="block text-[10px] font-bold text-[#7A4148] uppercase tracking-wider mb-1">
                            Firm Keywords
                          </label>
                          <div className="relative flex items-center">
                            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 pointer-events-none" />
                            <input
                              type="text"
                              value={firmSearchQuery}
                              onChange={(e) => setFirmSearchQuery(e.target.value)}
                              placeholder="e.g. Vanguard Legal, London Chambers..."
                              className="w-full bg-[#F7F4EF] hover:bg-white text-[#3A2024] text-xs font-semibold rounded-xl pl-9 pr-3 py-2 border border-[#DCD5C3] focus:outline-none focus:ring-2 focus:ring-[#3A2024] transition-all placeholder:text-slate-400"
                            />
                          </div>
                        </div>
                      </div>

                      <Button
                        type="submit"
                        variant="brass"
                        size="sm"
                        className="w-full justify-center font-extrabold rounded-xl py-2.5 shadow-md text-sm"
                      >
                        <Search className="w-4 h-4" />
                        <span>Search Partner Law Firms</span>
                      </Button>
                    </div>
                  )}
                </form>
              </div>

              {/* METRICS NUMBERS PUSHED 20px LOWER (pt-7) AND SPREAD EVEN WIDER (-mx-20) */}
              <div className="pt-7 grid grid-cols-4 gap-4 text-center -mx-6 sm:-mx-20 px-2">
                <div>
                  <p className="text-base sm:text-2xl font-black text-[#B4976B] leading-tight">2,500+</p>
                  <p className="text-[10px] sm:text-xs text-slate-300 font-semibold mt-0.5">Verified Lawyers</p>
                </div>
                <div>
                  <p className="text-base sm:text-2xl font-black text-[#B4976B] leading-tight">80+</p>
                  <p className="text-[10px] sm:text-xs text-slate-300 font-semibold mt-0.5">Partner Firms</p>
                </div>
                <div>
                  <p className="text-base sm:text-2xl font-black text-[#B4976B] leading-tight">98.4%</p>
                  <p className="text-[10px] sm:text-xs text-slate-300 font-semibold mt-0.5">Match Rate</p>
                </div>
                <div>
                  <p className="text-base sm:text-2xl font-black text-[#B4976B] leading-tight">$1.2B+</p>
                  <p className="text-[10px] sm:text-xs text-slate-300 font-semibold mt-0.5">Deals Advised</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. HIGH-DEMAND CATEGORY SPOTLIGHT SECTION (IMMIGRATION & GLOBAL MOBILITY FOCUS) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="bg-[#3A2024] text-white p-8 sm:p-10 rounded-3xl border-2 border-[#B4976B] shadow-2xl relative overflow-hidden space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-[#7A4148]">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#B4976B]/20 text-[#B4976B] text-xs font-extrabold uppercase tracking-wider border border-[#B4976B]/40">
                <PlaneTakeoff className="w-4 h-4 text-[#B4976B]" />
                <span>High-Demand Practice Spotlight</span>
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight text-white">
                Immigration, Golden Visas & Global Mobility
              </h2>
              <p className="text-slate-300 text-sm max-w-2xl">
                Specialized counsel for US O-1/EB-1 extraordinary visas, UK tech relocation, Portugal Golden Visas, D8 Digital Nomad status, and pan-European residency.
              </p>
            </div>

            {/* Category Spotlight Switcher Buttons */}
            <div className="flex flex-wrap gap-2">
              {[
                { id: "Immigration & Mobility", label: "Immigration & Mobility" },
                { id: "Technology & Data Privacy", label: "AI & Tech Privacy" },
                { id: "Corporate & Commercial", label: "Corporate M&A" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setSpotlightCategory(tab.id)}
                  className={`px-3.5 py-2 text-xs font-extrabold rounded-xl transition-all cursor-pointer ${
                    spotlightCategory === tab.id
                      ? "bg-[#B4976B] text-[#3A2024] shadow-md"
                      : "bg-[#2b171a] text-slate-300 hover:bg-[#7A4148]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Spotlight Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {spotlightLawyers.map((lawyer) => (
              <LawyerCard
                key={lawyer.id}
                lawyer={lawyer}
                onBookConsultation={handleBookConsultation}
              />
            ))}
          </div>

          <div className="pt-2 text-center">
            <Link to={`/lawyers?practiceArea=${encodeURIComponent(spotlightCategory)}`}>
              <Button variant="brass" size="md" className="font-extrabold rounded-xl">
                <span>View All {spotlightCategory} Specialists</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* 3. PRACTITIONER ONBOARDING BANNER (ATTORNEY & LAW FIRM JOIN SECTION) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-[#DCD5C3] p-8 sm:p-10 shadow-xl flex flex-col lg:flex-row items-center justify-between gap-8 relative overflow-hidden">
          <div className="space-y-4 max-w-2xl text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F7F4EF] border border-[#DCD5C3] text-[#7A4148] text-xs font-extrabold uppercase tracking-wider">
              <UserCheck className="w-4 h-4 text-[#B4976B]" />
              <span>For Legal Practitioners & Partners</span>
            </div>
            <h2 className="text-3xl font-extrabold text-[#3A2024] tracking-tight">
              Are You a Licensed Attorney or Partner at a Law Firm?
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed font-medium">
              Join Counsel's bar-verified network. Receive direct consultation requests from corporate clients, tech founders, and private individuals across US, UK, and European jurisdictions.
            </p>
            <div className="flex flex-wrap gap-4 text-xs font-extrabold text-[#3A2024]">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                <span>Verified Bar Profile</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                <span>Enterprise RFP Matchmaking</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                <span>Confidential Client Inquiries</span>
              </div>
            </div>
          </div>

          <div className="shrink-0 w-full sm:w-auto text-center">
            <Link to="/join">
              <Button variant="brass" size="lg" className="w-full sm:w-auto font-extrabold rounded-2xl shadow-xl px-8">
                <UserCheck className="w-4 h-4" />
                <span>Apply for Network Verification</span>
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* 4. LAW FIRMS SHOWCASE SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-extrabold text-[#7A4148] uppercase tracking-wider">
              Institutional Practices
            </span>
            <h2 className="text-3xl font-extrabold text-[#3A2024] tracking-tight mt-1">
              Top Partner Law Firms
            </h2>
          </div>
          <Link
            to="/firms"
            className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#7A4148] hover:text-[#3A2024] transition-colors"
          >
            <span>Explore All Law Firms</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {featuredFirms.map((firm) => (
            <FirmCard key={firm.id} firm={firm} />
          ))}
        </div>
      </section>

      {/* 5. PRACTICE AREAS CATEGORY GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 pt-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-extrabold text-[#7A4148] uppercase tracking-wider">
              Legal Specializations
            </span>
            <h2 className="text-3xl font-extrabold text-[#3A2024] tracking-tight mt-1">
              Explore Practice Areas
            </h2>
          </div>
          <Link
            to="/practice-areas"
            className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#7A4148] hover:text-[#3A2024] transition-colors"
          >
            <span>View All 10 Practice Areas</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PRACTICE_AREAS.slice(0, 6).map((pa) => (
            <PracticeAreaCard key={pa.id} practiceArea={pa} />
          ))}
        </div>
      </section>

      {/* 6. FEATURED VERIFIED ATTORNEYS */}
      <section className="bg-[#EFEADF]/60 py-16 border-y border-[#DCD5C3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-extrabold text-[#7A4148] uppercase tracking-wider">
                Top Rated Counsel
              </span>
              <h2 className="text-3xl font-extrabold text-[#3A2024] tracking-tight mt-1">
                Featured Legal Professionals
              </h2>
            </div>
            <Link
              to="/lawyers"
              className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#7A4148] hover:text-[#3A2024] transition-colors"
            >
              <span>Search All Lawyers</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredLawyers.map((lawyer) => (
              <LawyerCard
                key={lawyer.id}
                lawyer={lawyer}
                onBookConsultation={handleBookConsultation}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 7. BOTTOM CONSULTATION CTA */}
      <section className="max-w-5xl mx-auto px-4">
        <div className="bg-[#3A2024] border border-[#2b171a] text-white rounded-3xl p-8 sm:p-12 text-center space-y-6 shadow-2xl relative overflow-hidden">
          <div className="relative z-10 space-y-6">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Ready to Speak with a Verified Lawyer or Retain a Law Firm?
            </h2>
            <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto leading-relaxed font-medium">
              Schedule your confidential strategy consultation or submit a corporate retainer proposal today.
            </p>
            <div className="pt-2">
              <Button
                variant="brass"
                size="md"
                className="font-extrabold rounded-2xl shadow-xl px-8"
                onClick={() => {
                  setSelectedConsultationLawyer(LAWYERS[0]);
                  setIsConsultationModalOpen(true);
                }}
              >
                Get Legal Consultation Now
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Global Consultation Modal */}
      <ConsultationModal
        isOpen={isConsultationModalOpen}
        onClose={() => setIsConsultationModalOpen(false)}
        selectedLawyer={selectedConsultationLawyer}
      />
    </div>
  );
}
