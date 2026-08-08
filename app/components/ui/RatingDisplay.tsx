import { Star } from "lucide-react";
import React from "react";
import { cn } from "../../utils/cn";

export interface RatingDisplayProps {
  rating: number;
  reviewCount?: number;
  className?: string;
  size?: "sm" | "md";
}

export const RatingDisplay: React.FC<RatingDisplayProps> = ({
  rating,
  reviewCount,
  className,
  size = "sm",
}) => {
  return (
    <div className={cn("inline-flex items-center gap-1.5", className)}>
      <div className="flex items-center text-amber-400">
        <Star className={cn("fill-amber-400", size === "sm" ? "w-3.5 h-3.5" : "w-4 h-4")} />
      </div>
      <span className={cn("font-extrabold text-slate-900", size === "sm" ? "text-xs" : "text-sm")}>
        {rating.toFixed(1)}
      </span>
      {typeof reviewCount === "number" && (
        <span className={cn("text-slate-500 font-medium", size === "sm" ? "text-xs" : "text-xs")}>
          ({reviewCount} reviews)
        </span>
      )}
    </div>
  );
};
