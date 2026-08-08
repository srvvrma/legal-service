import { ArrowUpRight, Building2, Globe, Mail, MapPin, Phone, Scale, ShieldCheck } from "lucide-react";
import React from "react";
import { Link } from "react-router";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          {/* Column 1: Brand & Overview */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold shadow-md shadow-blue-600/30">
                <Scale className="w-5 h-5 text-white" />
              </div>
              <span className="text-2xl font-extrabold tracking-tight text-white">
                Counsel
              </span>
            </Link>
            <p className="text-slate-400 text-sm max-w-sm leading-relaxed">
              The right legal expertise, when it matters. Counsel connects individuals, founders, and enterprises with verified legal professionals across the United States, United Kingdom, and Europe.
            </p>
            <div className="pt-2 flex items-center gap-2 text-slate-400 text-xs">
              <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>Verified Bar Credentials • Strict Data Privacy • Cross-Border Expertise</span>
            </div>
          </div>

          {/* Column 2: Key Practice Areas */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-blue-400">
              Practice Areas
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/practice-areas/corporate-commercial" className="hover:text-white transition-colors">
                  Corporate & Commercial
                </Link>
              </li>
              <li>
                <Link to="/practice-areas/technology-data-privacy" className="hover:text-white transition-colors">
                  Technology & Data Privacy
                </Link>
              </li>
              <li>
                <Link to="/practice-areas/intellectual-property" className="hover:text-white transition-colors">
                  Intellectual Property
                </Link>
              </li>
              <li>
                <Link to="/practice-areas/employment-labor" className="hover:text-white transition-colors">
                  Employment & Labor
                </Link>
              </li>
              <li>
                <Link to="/practice-areas/real-estate-construction" className="hover:text-white transition-colors">
                  Real Estate & Property
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Global Hubs */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-blue-400">
              Global Locations
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/lawyers?location=New+York" className="hover:text-white transition-colors">
                  New York, US
                </Link>
              </li>
              <li>
                <Link to="/lawyers?location=London" className="hover:text-white transition-colors">
                  London, UK
                </Link>
              </li>
              <li>
                <Link to="/lawyers?location=San+Francisco" className="hover:text-white transition-colors">
                  San Francisco, US
                </Link>
              </li>
              <li>
                <Link to="/lawyers?location=Amsterdam" className="hover:text-white transition-colors">
                  Amsterdam, NL
                </Link>
              </li>
              <li>
                <Link to="/lawyers?location=Lisbon" className="hover:text-white transition-colors">
                  Lisbon, PT
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Client Support */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-blue-400">
              Client Consultations
            </h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-blue-500 shrink-0" />
                <span>+1 (800) 555-0199</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-blue-500 shrink-0" />
                <span>consult@counsel-legal.com</span>
              </li>
              <li className="pt-2 text-xs text-slate-500 leading-relaxed">
                Headquarters:<br />
                250 Vesey Street, 28th Floor<br />
                New York, NY 10281
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Counsel Legal Technology Platform. All rights reserved.</p>
          <p className="text-center sm:text-right flex items-center gap-1.5 font-medium">
            <span>Crafted with excellence by</span>
            <span className="font-extrabold text-[#B4976B] bg-[#B4976B]/10 px-2.5 py-1 rounded-full border border-[#B4976B]/20 text-[#F7F4EF]">
              Saurabh Verma
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
};
