import { ArrowRight, Building, Building2, FileCheck, Gavel, Globe, HeartHandshake, Lightbulb, Receipt, ShieldAlert, Users } from "lucide-react";
import React from "react";
import { Link } from "react-router";
import { PracticeArea } from "../../types/lawyer";
import { cn } from "../../utils/cn";

export interface PracticeAreaCardProps {
  practiceArea: PracticeArea;
  className?: string;
}

const ICON_MAP: Record<string, React.FC<{ className?: string }>> = {
  Building2,
  ShieldAlert,
  Lightbulb,
  Users,
  Building,
  Gavel,
  Globe,
  FileCheck,
  Receipt,
  HeartHandshake,
};

export const PracticeAreaCard: React.FC<PracticeAreaCardProps> = ({
  practiceArea,
  className,
}) => {
  const IconComponent = ICON_MAP[practiceArea.iconName] || ScaleIcon;

  return (
    <Link
      to={`/practice-areas/${practiceArea.slug}`}
      className={cn(
        "group bg-white rounded-2xl border border-[#DCD5C3] p-6 shadow-2xs transition-all duration-300 flex flex-col justify-between space-y-5 relative overflow-hidden",
        "hover:-translate-y-1.5 hover:shadow-2xl hover:border-[#7A4148] hover:ring-1 hover:ring-[#B4976B]/50",
        "before:absolute before:top-0 before:left-0 before:right-0 before:h-[3px] before:bg-gradient-to-r before:from-[#B4976B] before:via-[#3A2024] before:to-[#B4976B] before:opacity-0 hover:before:opacity-100 before:transition-opacity before:duration-300",
        className
      )}
    >
      <div className="space-y-4 relative z-10">
        {/* Practice Icon & Badge */}
        <div className="flex items-center justify-between">
          <div className="w-12 h-12 rounded-2xl bg-[#3A2024] text-[#B4976B] border border-[#2b171a] flex items-center justify-center font-bold group-hover:bg-[#B4976B] group-hover:text-[#3A2024] group-hover:scale-110 group-hover:rotate-1 transition-all duration-300 shadow-md">
            <IconComponent className="w-6 h-6 transition-transform duration-300 group-hover:scale-110" />
          </div>
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#3A2024] bg-[#F7F4EF] px-2.5 py-1 rounded-full border border-[#DCD5C3] group-hover:border-[#B4976B]/40 group-hover:bg-[#3A2024] group-hover:text-white transition-all duration-300">
            {practiceArea.category}
          </span>
        </div>

        {/* Title & Description */}
        <div className="space-y-1.5">
          <h3 className="text-xl font-extrabold text-[#3A2024] tracking-tight group-hover:text-[#7A4148] transition-colors duration-200">
            {practiceArea.title}
          </h3>
          <p className="text-slate-600 text-xs leading-relaxed line-clamp-3 group-hover:text-slate-800 transition-colors">
            {practiceArea.shortDescription}
          </p>
        </div>
      </div>

      {/* Footer Info */}
      <div className="pt-4 border-t border-[#F0EAD9] group-hover:border-[#B4976B]/30 flex items-center justify-between text-xs transition-colors relative z-10">
        <span className="font-bold text-[#3A2024] bg-[#F7F4EF] px-2.5 py-1 rounded-lg border border-[#DCD5C3] group-hover:bg-white group-hover:border-[#B4976B] transition-all">
          {practiceArea.lawyerCount} Attorneys Available
        </span>
        <div className="inline-flex items-center gap-1 font-extrabold text-[#7A4148] group-hover:text-[#3A2024] group-hover:translate-x-1.5 transition-all">
          <span>Explore</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </div>
      </div>
    </Link>
  );
};

const ScaleIcon: React.FC<{ className?: string }> = ({ className = "w-5 h-5" }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6l9-4 9 4v12l-9 4-9-4V6z" />
  </svg>
);
