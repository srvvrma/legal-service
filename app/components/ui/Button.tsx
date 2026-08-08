import React from "react";
import { cn } from "../../utils/cn";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "brass" | "dark" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}) => {
  return (
    <button
      className={cn(
        "inline-flex items-center gap-2 font-extrabold tracking-tight transition-all duration-200 cursor-pointer select-none rounded-xl disabled:opacity-50 disabled:cursor-not-allowed",
        variant === "primary" &&
          "bg-[#3A2024] hover:bg-[#7A4148] text-white shadow-md shadow-[#3A2024]/20 active:scale-[0.98] border border-[#2b171a]",
        variant === "brass" &&
          "bg-[#B4976B] hover:bg-[#9E8256] text-[#3A2024] font-extrabold shadow-md shadow-[#B4976B]/25 active:scale-[0.98]",
        variant === "secondary" &&
          "bg-[#7A4148] hover:bg-[#5C3036] text-white shadow-md active:scale-[0.98]",
        variant === "dark" &&
          "bg-[#3A2024] hover:bg-[#7A4148] text-white border border-[#2b171a] shadow-md active:scale-[0.98]",
        variant === "outline" &&
          "bg-white hover:bg-[#F7F4EF] text-[#3A2024] border border-[#DCD5C3] shadow-2xs active:scale-[0.98]",
        variant === "ghost" &&
          "bg-transparent hover:bg-[#EFEADF] text-[#3A2024] hover:text-[#3A2024]",
        size === "sm" && "px-3 py-1.5 text-xs rounded-lg",
        size === "md" && "px-4 py-2.5 text-sm rounded-xl",
        size === "lg" && "px-6 py-3.5 text-base rounded-2xl",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};
