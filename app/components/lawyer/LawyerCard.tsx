import { Bookmark, Briefcase, Calendar, CheckCircle2, Globe, MapPin, Scale } from "lucide-react";
import React from "react";
import { Link } from "react-router";
import { useSavedLawyers } from "../../context/SavedLawyersContext";
import { Lawyer } from "../../types/lawyer";
import { cn } from "../../utils/cn";
import { Button } from "../ui/Button";
import { RatingDisplay } from "../ui/RatingDisplay";
import { VerificationBadge } from "../ui/VerificationBadge";

export interface LawyerCardProps {
  lawyer: Lawyer;
  onBookConsultation?: (lawyer: Lawyer) => void;
  variant?: "grid" | "list";
}

export const LawyerCard: React.FC<LawyerCardProps> = ({
  lawyer,
  onBookConsultation,
  variant = "grid",
}) => {
  const { isLawyerSaved, toggleSaveLawyer } = useSavedLawyers();
  const isSaved = isLawyerSaved(lawyer.id);

  return (
    <div
      className={cn(
        "group bg-white rounded-2xl border border-[#DCD5C3] p-5 shadow-2xs transition-all duration-300 flex flex-col justify-between relative overflow-hidden",
        "hover:-translate-y-1.5 hover:shadow-2xl hover:border-[#7A4148] hover:ring-1 hover:ring-[#B4976B]/50",
        "before:absolute before:top-0 before:left-0 before:right-0 before:h-[3px] before:bg-gradient-to-r before:from-[#B4976B] before:via-[#3A2024] before:to-[#B4976B] before:opacity-0 hover:before:opacity-100 before:transition-opacity before:duration-300",
        variant === "list" ? "sm:flex-row sm:items-center gap-6" : "space-y-4"
      )}
    >
      {/* Top Banner & Quick Info */}
      <div className={cn("flex gap-4 items-start relative z-10", variant === "list" ? "flex-1 min-w-0" : "")}>
        {/* Portrait with Status Badge */}
        <div className="relative shrink-0">
          <img
            src={lawyer.portrait}
            alt={lawyer.name}
            className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border border-[#DCD5C3] shadow-xs group-hover:scale-105 group-hover:ring-2 group-hover:ring-[#B4976B] transition-all duration-300"
          />
          {lawyer.verified && (
            <span className="absolute -bottom-1 -right-1 bg-emerald-700 text-white p-0.5 rounded-full ring-2 ring-white">
              <CheckCircle2 className="w-3.5 h-3.5 fill-emerald-700 text-white" />
            </span>
          )}
        </div>

        {/* Lawyer Credentials */}
        <div className="space-y-1 min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <Link
              to={`/lawyers/${lawyer.id}`}
              className="font-extrabold text-[#3A2024] text-base sm:text-lg tracking-tight hover:text-[#7A4148] transition-colors line-clamp-1"
            >
              {lawyer.name}
            </Link>
            <button
              onClick={() => toggleSaveLawyer(lawyer.id)}
              className={cn(
                "p-1.5 rounded-lg border transition-all cursor-pointer shrink-0",
                isSaved
                  ? "bg-[#B4976B]/15 border-[#B4976B] text-[#3A2024]"
                  : "bg-[#F7F4EF] border-[#DCD5C3] text-slate-400 hover:text-slate-700 hover:bg-[#EFEADF]"
              )}
              title={isSaved ? "Remove from bookmarks" : "Bookmark attorney"}
              aria-label="Bookmark attorney"
            >
              <Bookmark className={cn("w-4 h-4", isSaved ? "fill-[#B4976B]" : "")} />
            </button>
          </div>

          <p className="text-xs font-semibold text-slate-600 line-clamp-1">{lawyer.title}</p>
          <p className="text-xs text-[#7A4148] font-bold line-clamp-1">{lawyer.firm}</p>

          <div className="pt-1 flex flex-wrap items-center gap-2 text-xs">
            <span className="inline-flex items-center gap-1 text-slate-600 font-semibold">
              <MapPin className="w-3.5 h-3.5 text-[#B4976B] shrink-0" />
              {lawyer.location}
            </span>
            <span className="text-slate-300">•</span>
            <span className="inline-flex items-center gap-1 text-[#3A2024] font-bold bg-[#F7F4EF] px-2 py-0.5 rounded-md border border-[#DCD5C3] group-hover:bg-white transition-colors">
              <Briefcase className="w-3 h-3 text-[#B4976B] shrink-0" />
              {lawyer.yearsExperience} Yrs Exp
            </span>
          </div>
        </div>
      </div>

      {/* Middle Section: Practice Areas & Rating */}
      <div className={cn("space-y-3 pt-3 border-t border-[#F0EAD9] group-hover:border-[#B4976B]/30 transition-colors relative z-10", variant === "list" ? "sm:border-t-0 sm:pt-0 sm:w-64 shrink-0" : "")}>
        <div className="flex flex-wrap gap-1.5">
          {lawyer.practiceAreas.slice(0, 3).map((pa) => (
            <span
              key={pa}
              className="text-[11px] font-bold text-[#3A2024] bg-[#F7F4EF] px-2.5 py-1 rounded-lg border border-[#DCD5C3] group-hover:border-[#B4976B]/40 transition-colors"
            >
              {pa}
            </span>
          ))}
          {lawyer.practiceAreas.length > 3 && (
            <span className="text-[11px] font-semibold text-slate-500 bg-white px-2 py-1 rounded-lg border border-[#DCD5C3]">
              +{lawyer.practiceAreas.length - 3} more
            </span>
          )}
        </div>

        <div className="flex items-center justify-between">
          <RatingDisplay rating={lawyer.rating} reviewCount={lawyer.reviewCount} />
          <span className="text-[11px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
            {lawyer.availability}
          </span>
        </div>
      </div>

      {/* Action Footer Button */}
      <div className={cn("pt-3 border-t border-[#F0EAD9] group-hover:border-[#B4976B]/30 flex items-center gap-2 relative z-10 transition-colors", variant === "list" ? "sm:border-t-0 sm:pt-0 shrink-0" : "")}>
        <Link to={`/lawyers/${lawyer.id}`} className="flex-1">
          <Button variant="outline" size="sm" className="w-full justify-center text-xs">
            View Profile
          </Button>
        </Link>
        <Button
          variant="brass"
          size="sm"
          className="flex-1 justify-center text-xs font-bold group-hover:shadow-md"
          onClick={() => onBookConsultation && onBookConsultation(lawyer)}
        >
          <Calendar className="w-3.5 h-3.5" />
          <span>Consult</span>
        </Button>
      </div>
    </div>
  );
};
