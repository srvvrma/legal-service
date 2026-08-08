import { CheckCircle2, ShieldCheck } from "lucide-react";
import React from "react";
import { cn } from "../../utils/cn";

export interface VerificationBadgeProps {
  className?: string;
  showText?: boolean;
}

export const VerificationBadge: React.FC<VerificationBadgeProps> = ({
  className,
  showText = true,
}) => {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-1 bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-bold px-2 py-0.5 rounded-full select-none",
        className
      )}
      title="Verified Attorney — Bar Admission & Credentials Checked"
    >
      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 fill-emerald-100" />
      {showText && <span>Verified Counsel</span>}
    </div>
  );
};
