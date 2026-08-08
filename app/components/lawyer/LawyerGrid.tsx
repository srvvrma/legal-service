import React from "react";
import { Lawyer } from "../../types/lawyer";
import { cn } from "../../utils/cn";
import { LawyerCard } from "./LawyerCard";

export interface LawyerGridProps {
  lawyers: Lawyer[];
  onBookConsultation?: (lawyer: Lawyer) => void;
  viewMode?: "grid" | "list";
  className?: string;
}

export const LawyerGrid: React.FC<LawyerGridProps> = ({
  lawyers,
  onBookConsultation,
  viewMode = "grid",
  className,
}) => {
  if (lawyers.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-slate-100 text-slate-400 mx-auto flex items-center justify-center font-bold text-2xl">
          !
        </div>
        <h3 className="text-xl font-extrabold text-slate-900">No Attorneys Matched Your Filters</h3>
        <p className="text-slate-500 text-sm max-w-md mx-auto">
          Try expanding your location, clearing specific practice area filters, or adjusting your search terms.
        </p>
      </div>
    );
  }

  return (
    <div
      className={cn(
        viewMode === "grid"
          ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          : "space-y-4",
        className
      )}
    >
      {lawyers.map((lawyer) => (
        <LawyerCard
          key={lawyer.id}
          lawyer={lawyer}
          onBookConsultation={onBookConsultation}
          variant={viewMode}
        />
      ))}
    </div>
  );
};
