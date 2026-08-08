import { ArrowRight, Building2, CheckCircle2, Globe, MapPin, Users } from "lucide-react";
import React from "react";
import { Link } from "react-router";
import { LawFirm } from "../../types/lawyer";
import { cn } from "../../utils/cn";
import { Button } from "../ui/Button";
import { RatingDisplay } from "../ui/RatingDisplay";

export interface FirmCardProps {
  firm: LawFirm;
  className?: string;
}

export const FirmCard: React.FC<FirmCardProps> = ({ firm, className }) => {
  return (
    <div
      className={cn(
        "group bg-white rounded-2xl border border-[#DCD5C3] p-6 shadow-2xs transition-all duration-300 flex flex-col justify-between space-y-5 relative overflow-hidden",
        "hover:-translate-y-1.5 hover:shadow-2xl hover:border-[#7A4148] hover:ring-1 hover:ring-[#B4976B]/50",
        "before:absolute before:top-0 before:left-0 before:right-0 before:h-[3px] before:bg-gradient-to-r before:from-[#B4976B] before:via-[#3A2024] before:to-[#B4976B] before:opacity-0 hover:before:opacity-100 before:transition-opacity before:duration-300",
        className
      )}
    >
      <div className="space-y-4 relative z-10">
        {/* Logo & Basic Location */}
        <div className="flex items-start gap-4">
          <img
            src={firm.logoUrl}
            alt={firm.name}
            className="w-14 h-14 rounded-xl object-cover border border-[#DCD5C3] shadow-xs group-hover:scale-105 group-hover:ring-2 group-hover:ring-[#B4976B] transition-all duration-300 shrink-0"
          />

          <div className="min-w-0 flex-1 space-y-1">
            <div className="flex items-center gap-1.5">
              <Link
                to={`/firms/${firm.id}`}
                className="font-extrabold text-[#3A2024] text-lg hover:text-[#7A4148] transition-colors line-clamp-1 tracking-tight"
              >
                {firm.name}
              </Link>
              {firm.verified && (
                <CheckCircle2 className="w-4 h-4 text-emerald-700 fill-emerald-100 shrink-0" />
              )}
            </div>

            <div className="flex items-center gap-2 text-xs text-slate-500 font-semibold">
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#B4976B]" />
                {firm.headquarters}
              </span>
              <span>•</span>
              <span>Estd. {firm.foundedYear}</span>
            </div>
          </div>
        </div>

        {/* Tagline */}
        <p className="text-slate-600 text-xs leading-relaxed line-clamp-2 font-medium group-hover:text-slate-800 transition-colors">
          {firm.tagline}
        </p>

        {/* Specialties Pills */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {firm.specialties.map((spec) => (
            <span
              key={spec}
              className="text-[11px] font-bold text-[#3A2024] bg-[#F7F4EF] px-2.5 py-1 rounded-lg border border-[#DCD5C3] group-hover:border-[#B4976B]/40 transition-colors"
            >
              {spec}
            </span>
          ))}
        </div>
      </div>

      {/* Footer Info & Action */}
      <div className="pt-4 border-t border-[#F0EAD9] group-hover:border-[#B4976B]/30 flex items-center justify-between transition-colors relative z-10">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1 text-xs font-bold text-[#3A2024] bg-[#F7F4EF] px-2.5 py-1 rounded-lg border border-[#DCD5C3] group-hover:bg-white transition-all">
            <Users className="w-3.5 h-3.5 text-[#B4976B]" />
            {firm.lawyerCount}+ Attorneys
          </span>
          <RatingDisplay rating={firm.rating} reviewCount={firm.reviewCount} />
        </div>

        <Link to={`/firms/${firm.id}`}>
          <Button variant="brass" size="sm" className="text-xs font-bold group-hover:shadow-lg">
            <span>View Firm</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </Link>
      </div>
    </div>
  );
};
