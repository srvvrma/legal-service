import { Award, Briefcase, Building2, CheckCircle2, FileCheck, Globe, GraduationCap, Lock, MapPin, Scale, ShieldCheck, UserCheck, X } from "lucide-react";
import React, { useState } from "react";
import { Link } from "react-router";
import { Button } from "../components/ui/Button";
import { CustomSelect } from "../components/ui/CustomSelect";

export function meta() {
  return [
    { title: "Join Counsel Network | Attorney & Law Firm Onboarding" },
    { name: "description", content: "Apply to join Counsel's verified legal network. Onboarding for licensed attorneys, senior partners, and institutional law firms across US, UK, and Europe." },
  ];
}

export default function PractitionerJoinPage() {
  const [onboardingType, setOnboardingType] = useState<"lawyer" | "firm">("lawyer");
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);

  // Form Fields
  const [applicantName, setApplicantName] = useState("");
  const [applicantEmail, setApplicantEmail] = useState("");
  const [applicantPhone, setApplicantPhone] = useState("");
  const [firmName, setFirmName] = useState("");
  const [primaryPractice, setPrimaryPractice] = useState("Corporate & Commercial");
  const [barNumber, setBarNumber] = useState("");
  const [jurisdiction, setJurisdiction] = useState("New York, US");
  const [yearsExperience, setYearsExperience] = useState("10-15");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [bioBrief, setBioBrief] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmitApplication = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep((step + 1) as any);
      return;
    }
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setStep(4);
    }, 700);
  };

  const practiceOptions = [
    { value: "Corporate & Commercial", label: "Corporate & Commercial" },
    { value: "Litigation & Dispute Resolution", label: "Litigation & Dispute Resolution" },
    { value: "Technology & Data Privacy", label: "Technology & Data Privacy" },
    { value: "Intellectual Property", label: "Intellectual Property" },
    { value: "Employment & Labor", label: "Employment & Labor" },
    { value: "Real Estate & Property", label: "Real Estate & Property" },
    { value: "Immigration & Mobility", label: "Immigration & Mobility" },
    { value: "Tax Law & Advisory", label: "Tax Law & Advisory" },
    { value: "Estate Planning & Private Client", label: "Estate Planning & Private Client" },
  ];

  const jurisdictionOptions = [
    { value: "New York, US", label: "New York, US" },
    { value: "California, US", label: "California, US" },
    { value: "Illinois, US", label: "Illinois, US" },
    { value: "Massachusetts, US", label: "Massachusetts, US" },
    { value: "England & Wales, UK", label: "England & Wales, UK" },
    { value: "Scotland, UK", label: "Scotland, UK" },
    { value: "Netherlands / EU", label: "Netherlands / EU Bar" },
    { value: "Portugal / EU", label: "Portugal / EU Bar" },
  ];

  return (
    <div className="space-y-12 pb-16">
      {/* Hero Header */}
      <section className="bg-[#3A2024] text-white py-14 px-4 sm:px-6 lg:px-8 border-b-2 border-[#B4976B] relative overflow-hidden">
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#B4976B_1px,transparent_1px)] [background-size:24px_24px]" />
        
        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#B4976B]/15 border border-[#B4976B]/30 text-[#B4976B] text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4 text-[#B4976B]" />
            <span>Practitioner Verification Portal</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
            Join Counsel's Verified Legal Network
          </h1>

          <p className="text-[#F7F4EF]/90 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Expand your legal practice. Counsel connects verified bar attorneys, corporate partners, and institutional law firms with enterprise clients and high-net-worth individuals.
          </p>
        </div>
      </section>

      {/* Main Onboarding Wizard Layout */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="bg-white rounded-3xl border border-[#DCD5C3] shadow-2xl overflow-hidden space-y-6">
          {/* Onboarding Mode Selector Header */}
          <div className="bg-[#3A2024] p-6 border-b border-[#2b171a] text-white space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-extrabold text-lg">Practitioner Application</h3>
                <p className="text-xs text-[#B4976B] mt-0.5">Select your registration profile type</p>
              </div>
              <span className="text-xs font-extrabold bg-[#B4976B] text-[#3A2024] px-2.5 py-1 rounded-full">
                Bar Verified Network
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 bg-[#2b171a] p-1.5 rounded-2xl border border-[#7A4148]/60 text-xs font-extrabold">
              <button
                type="button"
                onClick={() => {
                  setOnboardingType("lawyer");
                  setStep(1);
                }}
                className={`py-2.5 px-3 rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer ${
                  onboardingType === "lawyer"
                    ? "bg-[#B4976B] text-[#3A2024] font-black shadow-md"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                <UserCheck className="w-4 h-4" />
                <span>Individual Attorney</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setOnboardingType("firm");
                  setStep(1);
                }}
                className={`py-2.5 px-3 rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer ${
                  onboardingType === "firm"
                    ? "bg-[#B4976B] text-[#3A2024] font-black shadow-md"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                <Building2 className="w-4 h-4" />
                <span>Institutional Law Firm</span>
              </button>
            </div>
          </div>

          {/* Progress Indicator */}
          {step < 4 && (
            <div className="px-6 py-2 bg-[#F7F4EF] border-b border-[#DCD5C3] flex items-center justify-between text-xs font-bold text-slate-500">
              <span className={step >= 1 ? "text-[#7A4148]" : ""}>1. Credentials</span>
              <span>→</span>
              <span className={step >= 2 ? "text-[#7A4148]" : ""}>2. Profile & Practice</span>
              <span>→</span>
              <span className={step >= 3 ? "text-[#7A4148]" : ""}>3. Verification Review</span>
            </div>
          )}

          {/* Form Content Steps */}
          <div className="p-6 sm:p-8">
            {step === 1 && (
              <form onSubmit={handleSubmitApplication} className="space-y-5">
                <div className="space-y-1">
                  <h4 className="text-xl font-extrabold text-[#3A2024]">
                    {onboardingType === "lawyer" ? "Attorney License & Bar Credentials" : "Law Firm Entity Credentials"}
                  </h4>
                  <p className="text-xs text-slate-500">
                    We independently verify all bar admissions and state licensing before profile activation.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#3A2024] mb-1">
                        {onboardingType === "lawyer" ? "Full Name (as on Bar Roll)" : "Managing Partner Name"}
                      </label>
                      <input
                        type="text"
                        required
                        value={applicantName}
                        onChange={(e) => setApplicantName(e.target.value)}
                        placeholder="e.g. Eleanor Vance, Esq."
                        className="w-full bg-[#F7F4EF] border border-[#DCD5C3] rounded-xl px-3.5 py-2.5 text-sm font-semibold text-[#3A2024] focus:outline-none focus:ring-2 focus:ring-[#3A2024]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#3A2024] mb-1">
                        {onboardingType === "lawyer" ? "Law Firm / Chambers Name" : "Official Law Firm Entity Name"}
                      </label>
                      <input
                        type="text"
                        required
                        value={firmName}
                        onChange={(e) => setFirmName(e.target.value)}
                        placeholder="e.g. Vanguard Legal Group LLP"
                        className="w-full bg-[#F7F4EF] border border-[#DCD5C3] rounded-xl px-3.5 py-2.5 text-sm font-semibold text-[#3A2024] focus:outline-none focus:ring-2 focus:ring-[#3A2024]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#3A2024] mb-1">Professional Email</label>
                      <input
                        type="email"
                        required
                        value={applicantEmail}
                        onChange={(e) => setApplicantEmail(e.target.value)}
                        placeholder="evance@vanguard-legal.com"
                        className="w-full bg-[#F7F4EF] border border-[#DCD5C3] rounded-xl px-3.5 py-2.5 text-sm font-semibold text-[#3A2024] focus:outline-none focus:ring-2 focus:ring-[#3A2024]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#3A2024] mb-1">Direct Contact Phone</label>
                      <input
                        type="tel"
                        required
                        value={applicantPhone}
                        onChange={(e) => setApplicantPhone(e.target.value)}
                        placeholder="+1 (212) 555-0199"
                        className="w-full bg-[#F7F4EF] border border-[#DCD5C3] rounded-xl px-3.5 py-2.5 text-sm font-semibold text-[#3A2024] focus:outline-none focus:ring-2 focus:ring-[#3A2024]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <CustomSelect
                        label="Primary Bar Jurisdiction"
                        options={jurisdictionOptions}
                        value={jurisdiction}
                        onChange={setJurisdiction}
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#3A2024] mb-1">
                        {onboardingType === "lawyer" ? "Bar Registration / License ID" : "Entity Registration / Tax ID"}
                      </label>
                      <input
                        type="text"
                        required
                        value={barNumber}
                        onChange={(e) => setBarNumber(e.target.value)}
                        placeholder="e.g. NY-BAR-492019"
                        className="w-full bg-[#F7F4EF] border border-[#DCD5C3] rounded-xl px-3.5 py-2.5 text-sm font-semibold text-[#3A2024] focus:outline-none focus:ring-2 focus:ring-[#3A2024]"
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-4 flex justify-end">
                  <Button type="submit" variant="brass" size="md" className="font-extrabold rounded-xl">
                    Continue to Profile Details
                  </Button>
                </div>
              </form>
            )}

            {step === 2 && (
              <form onSubmit={handleSubmitApplication} className="space-y-5">
                <div className="space-y-1">
                  <h4 className="text-xl font-extrabold text-[#3A2024]">Practice Area & Portfolio Details</h4>
                  <p className="text-xs text-slate-500">
                    Define your specializations to match with high-intent client inquiries.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <CustomSelect
                      label="Primary Specialization Group"
                      options={practiceOptions}
                      value={primaryPractice}
                      onChange={setPrimaryPractice}
                    />

                    <div>
                      <label className="block text-xs font-bold text-[#3A2024] mb-1">Official Website URL</label>
                      <input
                        type="url"
                        value={websiteUrl}
                        onChange={(e) => setWebsiteUrl(e.target.value)}
                        placeholder="https://vanguard-legal.com"
                        className="w-full bg-[#F7F4EF] border border-[#DCD5C3] rounded-xl px-3.5 py-2.5 text-sm font-semibold text-[#3A2024] focus:outline-none focus:ring-2 focus:ring-[#3A2024]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#3A2024] mb-1">
                      {onboardingType === "lawyer" ? "Attorney Profile Overview & Specializations" : "Law Firm Practice Group Overview"}
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={bioBrief}
                      onChange={(e) => setBioBrief(e.target.value)}
                      placeholder="Outline your legal background, key practice focus, representative transactions, and client types..."
                      className="w-full bg-[#F7F4EF] border border-[#DCD5C3] rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#3A2024] focus:outline-none focus:ring-2 focus:ring-[#3A2024] resize-none"
                    />
                  </div>
                </div>

                <div className="pt-4 flex items-center justify-between">
                  <Button type="button" variant="outline" size="sm" onClick={() => setStep(1)}>
                    Back
                  </Button>
                  <Button type="submit" variant="brass" size="md" className="font-extrabold rounded-xl">
                    Review Application
                  </Button>
                </div>
              </form>
            )}

            {step === 3 && (
              <div className="space-y-6">
                <div className="space-y-1">
                  <h4 className="text-xl font-extrabold text-[#3A2024]">Review Application Summary</h4>
                  <p className="text-xs text-slate-500">Confirm your details before submitting for Bar Verification.</p>
                </div>

                <div className="bg-[#F7F4EF] border border-[#DCD5C3] rounded-2xl p-5 space-y-3 text-xs text-slate-800">
                  <div className="flex justify-between border-b border-[#DCD5C3] pb-2 font-bold text-[#3A2024]">
                    <span>Application Type:</span>
                    <span className="text-[#7A4148]">
                      {onboardingType === "lawyer" ? "Individual Attorney Profile" : "Institutional Law Firm Entity"}
                    </span>
                  </div>
                  <div className="flex justify-between border-b border-[#DCD5C3] pb-2">
                    <span>Applicant Name:</span>
                    <span className="font-semibold text-[#3A2024]">{applicantName}</span>
                  </div>
                  <div className="flex justify-between border-b border-[#DCD5C3] pb-2">
                    <span>Firm Affiliation:</span>
                    <span className="font-semibold text-[#3A2024]">{firmName}</span>
                  </div>
                  <div className="flex justify-between border-b border-[#DCD5C3] pb-2">
                    <span>Bar Jurisdiction & ID:</span>
                    <span className="font-semibold text-[#3A2024]">{jurisdiction} ({barNumber})</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Primary Focus:</span>
                    <span className="font-semibold text-[#3A2024]">{primaryPractice}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <Button type="button" variant="outline" size="sm" onClick={() => setStep(2)}>
                    Back & Edit
                  </Button>
                  <Button
                    type="button"
                    variant="brass"
                    size="md"
                    disabled={isSubmitting}
                    onClick={handleSubmitApplication}
                    className="font-extrabold rounded-xl"
                  >
                    {isSubmitting ? "Submitting for Verification..." : "Submit Verification Application"}
                  </Button>
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="text-center py-8 space-y-5">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-800 mx-auto flex items-center justify-center font-bold">
                  <CheckCircle2 className="w-8 h-8 text-emerald-700" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-2xl font-black text-[#3A2024]">Application Under Verification Review</h4>
                  <p className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed">
                    Thank you, {applicantName}. Our verification compliance team will review your Bar License ({barNumber}) against state and national registries. Approval takes 24 to 48 hours.
                  </p>
                </div>

                <div className="pt-2">
                  <Link to="/">
                    <Button variant="primary" size="md" className="font-bold rounded-xl">
                      Return to Counsel Homepage
                    </Button>
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
