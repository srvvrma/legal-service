import { Building2, Globe, MapPin, Search, ShieldCheck } from "lucide-react";
import React, { useState } from "react";
import { Link } from "react-router";
import { FirmCard } from "../components/firm/FirmCard";
import { CustomSelect } from "../components/ui/CustomSelect";
import { LAW_FIRMS } from "../data/firms";

export function meta() {
  return [
    { title: "Law Firms Directory & Corporate Practice Groups | Counsel" },
    { name: "description", content: "Explore verified international law firms, corporate chambers, and litigation practices across US, UK, and European jurisdictions." },
  ];
}

export default function LawFirmsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("all");
  const [selectedSpecialty, setSelectedSpecialty] = useState("all");

  const locationOptions = [
    { value: "all", label: "All Global Offices" },
    { value: "New York", label: "New York, US" },
    { value: "London", label: "London, UK" },
    { value: "San Francisco", label: "San Francisco, US" },
    { value: "Chicago", label: "Chicago, US" },
    { value: "Amsterdam", label: "Amsterdam, NL" },
    { value: "Lisbon", label: "Lisbon, PT" },
  ];

  const specialtyOptions = [
    { value: "all", label: "All Specialization Groups" },
    { value: "Corporate & Commercial", label: "Corporate & Commercial" },
    { value: "Litigation & Dispute Resolution", label: "Litigation & Dispute Resolution" },
    { value: "Technology & Data Privacy", label: "Technology & Data Privacy" },
    { value: "Intellectual Property", label: "Intellectual Property" },
    { value: "Real Estate & Property", label: "Real Estate & Property" },
    { value: "Employment & Labor", label: "Employment & Labor" },
    { value: "Immigration & Mobility", label: "Immigration & Mobility" },
  ];

  const filteredFirms = LAW_FIRMS.filter((firm) => {
    if (selectedLocation !== "all" && !firm.headquarters.includes(selectedLocation) && !firm.offices.includes(selectedLocation)) {
      return false;
    }
    if (selectedSpecialty !== "all" && !firm.specialties.some((s) => s.toLowerCase().includes(selectedSpecialty.toLowerCase()))) {
      return false;
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchesName = firm.name.toLowerCase().includes(q);
      const matchesCity = firm.city.toLowerCase().includes(q);
      const matchesDesc = firm.description.toLowerCase().includes(q);
      const matchesTag = firm.tagline.toLowerCase().includes(q);
      if (!matchesName && !matchesCity && !matchesDesc && !matchesTag) return false;
    }
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Page Header */}
      <div className="space-y-3 text-center max-w-3xl mx-auto">
        <span className="text-xs font-extrabold text-blue-600 uppercase tracking-wider bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
          Institutional Law Practices
        </span>
        <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">
          Explore Verified Law Firms & Chambers
        </h1>
        <p className="text-slate-600 text-sm leading-relaxed">
          Counsel features top-tier commercial law firms, boutique IP practices, and high-court trial chambers operating across major global financial hubs.
        </p>
      </div>

      {/* Filter Bar Card */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs space-y-4 max-w-4xl mx-auto">
        <div className="relative flex items-center">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by law firm name, office location, or practice group (e.g. 'Vanguard', 'London', 'Litigation')..."
            className="w-full bg-slate-50 text-slate-900 text-sm font-semibold rounded-xl pl-10 pr-4 py-2.5 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all placeholder:text-slate-400"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <CustomSelect
            label="Filter by Headquarters / Office"
            icon={MapPin}
            options={locationOptions}
            value={selectedLocation}
            onChange={setSelectedLocation}
          />
          <CustomSelect
            label="Filter by Core Specialization"
            icon={Building2}
            options={specialtyOptions}
            value={selectedSpecialty}
            onChange={setSelectedSpecialty}
          />
        </div>
      </div>

      {/* Firm Results Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between text-xs font-bold text-slate-500">
          <span>Showing {filteredFirms.length} Law Firms</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredFirms.map((firm) => (
            <FirmCard key={firm.id} firm={firm} />
          ))}
        </div>
      </div>
    </div>
  );
}
