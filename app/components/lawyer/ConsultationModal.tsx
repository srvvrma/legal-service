import { Building2, Calendar, CheckCircle2, Clock, FileText, Lock, MessageSquare, Phone, Scale, ShieldCheck, User, Users, Video, X } from "lucide-react";
import React, { useState } from "react";
import { LawFirm, Lawyer } from "../../types/lawyer";
import { cn } from "../../utils/cn";
import { Button } from "../ui/Button";

export interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedLawyer?: Lawyer | null;
  selectedFirm?: LawFirm | null;
  initialMode?: "lawyer" | "firm";
}

export const ConsultationModal: React.FC<ConsultationModalProps> = ({
  isOpen,
  onClose,
  selectedLawyer,
  selectedFirm,
  initialMode = "lawyer",
}) => {
  const [hiringMode, setHiringMode] = useState<"lawyer" | "firm">(selectedFirm ? "firm" : initialMode);
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [consultationType, setConsultationType] = useState<string>("Video Call");
  const [firmEngagementScope, setFirmEngagementScope] = useState<string>("Corporate Retainer");
  const [selectedDate, setSelectedDate] = useState<string>("2026-02-12");
  const [selectedTime, setSelectedTime] = useState<string>("10:00 AM EST");
  const [clientName, setClientName] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [legalMatter, setLegalMatter] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) setStep(2);
    else if (step === 2) setStep(3);
    else if (step === 3) {
      setIsSubmitting(true);
      setTimeout(() => {
        setIsSubmitting(false);
        setStep(4);
      }, 700);
    }
  };

  const handleReset = () => {
    setStep(1);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#3A2024]/75 backdrop-blur-sm animate-in fade-in-50">
      <div className="bg-white w-full max-w-xl rounded-2xl border border-[#DCD5C3] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="bg-[#3A2024] text-white p-5 space-y-4 border-b border-[#2b171a]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#B4976B] text-[#3A2024] flex items-center justify-center font-bold">
                {hiringMode === "lawyer" ? <Scale className="w-4 h-4 text-[#3A2024]" /> : <Building2 className="w-4 h-4 text-[#3A2024]" />}
              </div>
              <div>
                <h3 className="font-extrabold text-base tracking-tight text-white">
                  {hiringMode === "lawyer" ? "Hire Individual Attorney" : "Retain Institutional Law Firm"}
                </h3>
                {selectedLawyer && hiringMode === "lawyer" && (
                  <p className="text-xs text-[#B4976B]">With {selectedLawyer.name} • {selectedLawyer.firm}</p>
                )}
                {selectedFirm && hiringMode === "firm" && (
                  <p className="text-xs text-[#B4976B]">Retaining {selectedFirm.name} • HQ: {selectedFirm.headquarters}</p>
                )}
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-[#7A4148] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Hiring Mode Switcher Tabs */}
          <div className="grid grid-cols-2 gap-1 bg-[#2b171a] p-1 rounded-xl border border-[#5C3036] text-xs font-bold">
            <button
              type="button"
              onClick={() => {
                setHiringMode("lawyer");
                setStep(1);
              }}
              className={cn(
                "py-1.5 px-3 rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer",
                hiringMode === "lawyer"
                  ? "bg-[#B4976B] text-[#3A2024] font-extrabold shadow-xs"
                  : "text-slate-300 hover:text-white"
              )}
            >
              <User className="w-3.5 h-3.5" />
              <span>Hire Attorney</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setHiringMode("firm");
                setStep(1);
              }}
              className={cn(
                "py-1.5 px-3 rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer",
                hiringMode === "firm"
                  ? "bg-[#B4976B] text-[#3A2024] font-extrabold shadow-xs"
                  : "text-slate-300 hover:text-white"
              )}
            >
              <Building2 className="w-3.5 h-3.5" />
              <span>Retain Law Firm</span>
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        {step < 4 && (
          <div className="bg-[#F7F4EF] px-6 py-2 border-b border-[#DCD5C3] flex items-center justify-between text-xs font-bold text-slate-500">
            <span className={cn(step >= 1 ? "text-[#7A4148]" : "")}>
              1. {hiringMode === "lawyer" ? "Format" : "Scope"}
            </span>
            <span>→</span>
            <span className={cn(step >= 2 ? "text-[#7A4148]" : "")}>2. Timing</span>
            <span>→</span>
            <span className={cn(step >= 3 ? "text-[#7A4148]" : "")}>3. Client Details</span>
          </div>
        )}

        {/* Modal Body Content */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          {step === 1 && hiringMode === "lawyer" && (
            <div className="space-y-4">
              <div>
                <h4 className="font-extrabold text-[#3A2024] text-base">Select Attorney Consultation Format</h4>
                <p className="text-xs text-slate-500 mt-0.5">
                  Choose your preferred format for the individual legal strategy session.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { title: "Video Call", desc: "30-min confidential video consultation", icon: Video },
                  { title: "Phone Consultation", desc: "Direct phone discovery session", icon: Phone },
                  { title: "Document Review", desc: "Upload & review legal agreements", icon: FileText },
                  { title: "In-Person Meeting", desc: "In-office conference at attorney firm", icon: User },
                ].map((item) => {
                  const Icon = item.icon;
                  const isSelected = consultationType === item.title;
                  return (
                    <button
                      key={item.title}
                      type="button"
                      onClick={() => setConsultationType(item.title)}
                      className={cn(
                        "p-4 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between space-y-2",
                        isSelected
                          ? "bg-[#B4976B]/15 border-[#B4976B] text-[#3A2024] ring-2 ring-[#B4976B]/20 shadow-xs"
                          : "bg-white border-[#DCD5C3] hover:border-slate-300 text-slate-700"
                      )}
                    >
                      <div className="flex items-center justify-between">
                        <Icon className={cn("w-5 h-5", isSelected ? "text-[#B4976B]" : "text-slate-400")} />
                        {isSelected && <CheckCircle2 className="w-4 h-4 text-[#B4976B]" />}
                      </div>
                      <div>
                        <p className="font-extrabold text-sm text-[#3A2024]">{item.title}</p>
                        <p className="text-[11px] text-slate-500 mt-0.5">{item.desc}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 1 && hiringMode === "firm" && (
            <div className="space-y-4">
              <div>
                <h4 className="font-extrabold text-[#3A2024] text-base">Select Corporate Engagement Scope</h4>
                <p className="text-xs text-slate-500 mt-0.5">
                  Specify your enterprise requirements for retaining the law firm practice group.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { title: "Corporate Retainer", desc: "Ongoing general corporate counsel & governance", icon: Building2 },
                  { title: "M&A / Transaction Deal Team", desc: "Dedicated team for venture or acquisition deals", icon: Users },
                  { title: "Litigation Trial Defense", desc: "High-stakes commercial litigation representation", icon: Scale },
                  { title: "RFP / Firm Proposal Request", desc: "Submit formal proposal request for review", icon: FileText },
                ].map((item) => {
                  const Icon = item.icon;
                  const isSelected = firmEngagementScope === item.title;
                  return (
                    <button
                      key={item.title}
                      type="button"
                      onClick={() => setFirmEngagementScope(item.title)}
                      className={cn(
                        "p-4 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between space-y-2",
                        isSelected
                          ? "bg-[#B4976B]/15 border-[#B4976B] text-[#3A2024] ring-2 ring-[#B4976B]/20 shadow-xs"
                          : "bg-white border-[#DCD5C3] hover:border-slate-300 text-slate-700"
                      )}
                    >
                      <div className="flex items-center justify-between">
                        <Icon className={cn("w-5 h-5", isSelected ? "text-[#B4976B]" : "text-slate-400")} />
                        {isSelected && <CheckCircle2 className="w-4 h-4 text-[#B4976B]" />}
                      </div>
                      <div>
                        <p className="font-extrabold text-sm text-[#3A2024]">{item.title}</p>
                        <p className="text-[11px] text-slate-500 mt-0.5">{item.desc}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div>
                <h4 className="font-extrabold text-[#3A2024] text-base">Choose Preferred Date & Time</h4>
                <p className="text-xs text-slate-500 mt-0.5">
                  Select a convenient window for the preliminary engagement meeting.
                </p>
              </div>

              <div className="space-y-3">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Target Dates
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {["2026-02-12", "2026-02-13", "2026-02-16"].map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => setSelectedDate(d)}
                      className={cn(
                        "py-2.5 px-3 rounded-xl border text-xs font-bold transition-all text-center cursor-pointer",
                        selectedDate === d
                          ? "bg-[#3A2024] border-[#3A2024] text-white shadow-xs"
                          : "bg-[#F7F4EF] border-[#DCD5C3] text-slate-700 hover:bg-[#EFEADF]"
                      )}
                    >
                      {new Date(d).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Time Slot
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {["09:30 AM EST", "11:00 AM EST", "02:30 PM EST"].map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setSelectedTime(t)}
                      className={cn(
                        "py-2 px-3 rounded-xl border text-xs font-bold transition-all text-center cursor-pointer",
                        selectedTime === t
                          ? "bg-[#3A2024] border-[#3A2024] text-white shadow-xs"
                          : "bg-[#F7F4EF] border-[#DCD5C3] text-slate-700 hover:bg-[#EFEADF]"
                      )}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <form onSubmit={handleNext} className="space-y-4">
              <div>
                <h4 className="font-extrabold text-[#3A2024] text-base">Your Contact & Entity Details</h4>
                <p className="text-xs text-slate-500 mt-0.5">
                  Communications are protected under Attorney-Client Privilege.
                </p>
              </div>

              <div className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Full Name</label>
                    <input
                      type="text"
                      required
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      placeholder="e.g. Sarah Jenkins"
                      className="w-full bg-[#F7F4EF] border border-[#DCD5C3] rounded-xl px-3.5 py-2.5 text-sm font-semibold text-[#3A2024] focus:outline-none focus:ring-2 focus:ring-[#3A2024]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Company / Entity (Optional)</label>
                    <input
                      type="text"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder="Acme Corp / Personal"
                      className="w-full bg-[#F7F4EF] border border-[#DCD5C3] rounded-xl px-3.5 py-2.5 text-sm font-semibold text-[#3A2024] focus:outline-none focus:ring-2 focus:ring-[#3A2024]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      value={clientEmail}
                      onChange={(e) => setClientEmail(e.target.value)}
                      placeholder="sarah@company.com"
                      className="w-full bg-[#F7F4EF] border border-[#DCD5C3] rounded-xl px-3.5 py-2.5 text-sm font-semibold text-[#3A2024] focus:outline-none focus:ring-2 focus:ring-[#3A2024]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Phone Number</label>
                    <input
                      type="tel"
                      required
                      value={clientPhone}
                      onChange={(e) => setClientPhone(e.target.value)}
                      placeholder="+1 (555) 019-2834"
                      className="w-full bg-[#F7F4EF] border border-[#DCD5C3] rounded-xl px-3.5 py-2.5 text-sm font-semibold text-[#3A2024] focus:outline-none focus:ring-2 focus:ring-[#3A2024]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {hiringMode === "lawyer" ? "Brief Description of Legal Matter" : "Scope of Law Firm Engagement / RFP Context"}
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={legalMatter}
                    onChange={(e) => setLegalMatter(e.target.value)}
                    placeholder={
                      hiringMode === "lawyer"
                        ? "Provide background context on your corporate, contract, IP, or personal legal inquiry..."
                        : "Describe required legal services, deal size, jurisdiction, and desired retainer timeline..."
                    }
                    className="w-full bg-[#F7F4EF] border border-[#DCD5C3] rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#3A2024] focus:outline-none focus:ring-2 focus:ring-[#3A2024] resize-none"
                  />
                </div>
              </div>
            </form>
          )}

          {step === 4 && (
            <div className="text-center py-6 space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 mx-auto flex items-center justify-center font-bold">
                <CheckCircle2 className="w-8 h-8 text-emerald-700" />
              </div>
              <div className="space-y-1">
                <h4 className="text-2xl font-black text-[#3A2024]">
                  {hiringMode === "lawyer" ? "Attorney Consultation Scheduled" : "Law Firm Engagement Request Received"}
                </h4>
                <p className="text-xs text-slate-500 max-w-md mx-auto">
                  {hiringMode === "lawyer"
                    ? `Your inquiry has been routed to ${selectedLawyer ? selectedLawyer.name : "Counsel Legal"}. The attorney will confirm within 4 hours.`
                    : `Your enterprise engagement request has been routed to ${selectedFirm ? selectedFirm.name : "Counsel Partner Firms"}. Managing partners will follow up with formal proposal materials.`}
                </p>
              </div>

              <div className="bg-[#F7F4EF] border border-[#DCD5C3] rounded-2xl p-4 text-left space-y-2 text-xs text-slate-700 max-w-md mx-auto">
                <div className="flex justify-between border-b border-[#DCD5C3] pb-1.5 font-bold text-[#3A2024]">
                  <span>Hiring Mode:</span>
                  <span className="text-[#7A4148]">
                    {hiringMode === "lawyer" ? `Attorney: ${consultationType}` : `Firm Scope: ${firmEngagementScope}`}
                  </span>
                </div>
                <div className="flex justify-between border-b border-[#DCD5C3] pb-1.5">
                  <span>Target Timing:</span>
                  <span className="font-semibold text-[#3A2024]">{selectedDate} @ {selectedTime}</span>
                </div>
                <div className="flex justify-between">
                  <span>Client Email:</span>
                  <span className="font-semibold text-[#3A2024]">{clientEmail}</span>
                </div>
              </div>

              <div className="pt-2">
                <Button variant="brass" size="md" className="font-bold rounded-xl" onClick={handleReset}>
                  Done & Return
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Modal Action Buttons */}
        {step < 4 && (
          <div className="p-4 bg-[#F7F4EF] border-t border-[#DCD5C3] flex items-center justify-between">
            {step > 1 ? (
              <Button variant="outline" size="sm" onClick={() => setStep((step - 1) as any)}>
                Back
              </Button>
            ) : (
              <div />
            )}

            <Button
              variant="brass"
              size="md"
              disabled={isSubmitting}
              onClick={(e) => {
                if (step === 3) handleNext(e);
                else setStep((step + 1) as any);
              }}
            >
              {isSubmitting ? "Submitting..." : step === 3 ? (hiringMode === "lawyer" ? "Submit Request" : "Submit Retainer RFP") : "Continue"}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};
