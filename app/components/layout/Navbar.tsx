import { ArrowRight, Bookmark, Building2, Menu, Scale, Search, Shield, UserCheck, X } from "lucide-react";
import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router";
import { useSavedLawyers } from "../../context/SavedLawyersContext";
import { cn } from "../../utils/cn";
import { Button } from "../ui/Button";

export const Navbar: React.FC<{ onRequestConsultation?: () => void }> = ({
  onRequestConsultation,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { savedCount } = useSavedLawyers();
  const location = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname, location.search]);

  const navLinks = [
    { label: "Find Lawyers", href: "/lawyers" },
    { label: "Law Firms", href: "/firms" },
    { label: "Practice Areas", href: "/practice-areas" },
    { label: "Bookmarked", href: "/saved", badge: savedCount },
  ];

  const isLinkActive = (href: string) => {
    if (href === "/") return location.pathname === "/";
    return location.pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#3A2024] border-b-2 border-[#B4976B] text-white shadow-2xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo & Wordmark */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-xl bg-[#B4976B] group-hover:bg-[#9E8256] text-[#3A2024] flex items-center justify-center font-black transition-all shadow-md shadow-[#B4976B]/30 ring-1 ring-[#B4976B]/50">
            <Scale className="w-5 h-5 text-[#3A2024]" />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-extrabold tracking-tight text-white leading-none group-hover:text-amber-200 transition-colors">
              Counsel
            </span>
            <span className="text-[9px] uppercase tracking-widest text-[#B4976B] font-bold mt-0.5">
              Legal Technology
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1.5">
          {navLinks.map((link) => {
            const active = isLinkActive(link.href);
            return (
              <Link
                key={link.label}
                to={link.href}
                className={cn(
                  "px-3.5 py-2 text-xs font-bold rounded-xl transition-all flex items-center gap-1.5",
                  active
                    ? "bg-[#7A4148] text-white font-extrabold shadow-sm border border-[#B4976B]/60"
                    : "text-[#F7F4EF]/85 hover:text-white hover:bg-[#7A4148]/60"
                )}
              >
                <span>{link.label}</span>
                {typeof link.badge === "number" && link.badge > 0 && (
                  <span className="bg-[#B4976B] text-[#3A2024] text-[10px] font-extrabold px-1.5 py-0.2 rounded-full">
                    {link.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Action Buttons: PROMINENT LARGE PRACTITIONER LINK + Client Consultation Button */}
        <div className="flex items-center gap-5">
          {/* PROMINENT LARGE PRACTITIONER LINK */}
          <Link
            to="/join"
            className="hidden lg:inline-flex items-center gap-1.5 text-sm sm:text-base font-black text-[#B4976B] hover:text-white transition-colors group"
          >
            <span>For Lawyers & Law Firms</span>
            <ArrowRight className="w-4 h-4 text-[#B4976B] group-hover:translate-x-1 transition-transform" />
          </Link>

          {/* Consultation Button for Clients */}
          <Button
            variant="brass"
            size="sm"
            className="hidden sm:inline-flex font-extrabold rounded-xl shadow-md border border-[#B4976B]"
            onClick={onRequestConsultation}
          >
            <span>Request Consultation</span>
          </Button>

          {/* Mobile Menu Trigger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg bg-[#7A4148] text-[#F7F4EF] hover:text-white border border-[#B4976B]/60"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#3A2024] border-b-2 border-[#B4976B] px-4 pt-2 pb-4 space-y-2 animate-in slide-in-from-top-2">
          {navLinks.map((link) => {
            const active = isLinkActive(link.href);
            return (
              <Link
                key={link.label}
                to={link.href}
                className={cn(
                  "flex items-center justify-between px-4 py-2.5 text-sm font-semibold rounded-xl transition-all",
                  active
                    ? "bg-[#B4976B] text-[#3A2024] font-bold"
                    : "text-slate-200 hover:bg-[#7A4148]"
                )}
              >
                <span>{link.label}</span>
                {typeof link.badge === "number" && link.badge > 0 && (
                  <span className="bg-[#3A2024] text-[#B4976B] text-xs font-bold px-2 py-0.5 rounded-full">
                    {link.badge}
                  </span>
                )}
              </Link>
            );
          })}
          <div className="pt-2 space-y-2">
            <Link to="/join" className="block w-full text-center py-2.5 text-sm font-black text-[#B4976B]">
              For Lawyers & Law Firms → Join Network
            </Link>
            <Button
              variant="brass"
              size="md"
              className="w-full justify-center font-bold rounded-xl"
              onClick={onRequestConsultation}
            >
              Request Legal Consultation
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};
