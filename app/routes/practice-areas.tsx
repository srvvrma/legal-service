import { ArrowRight, Scale, Search } from "lucide-react";
import React, { useState } from "react";
import { Link } from "react-router";
import { PracticeAreaCard } from "../components/practice/PracticeAreaCard";
import { PRACTICE_AREAS } from "../data/practiceAreas";

export function meta() {
  return [
    { title: "Legal Practice Areas & Specializations | Counsel" },
    { name: "description", content: "Explore legal practice areas including Corporate M&A, Technology & Data Privacy, Intellectual Property, Employment, Real Estate, and Tax Law." },
  ];
}

export default function PracticeAreasPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = ["all", "Business & Corporate", "Individual & Family", "Specialized Practice"];

  const filteredAreas = PRACTICE_AREAS.filter((pa) => {
    if (selectedCategory !== "all" && pa.category !== selectedCategory) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        pa.title.toLowerCase().includes(q) ||
        pa.shortDescription.toLowerCase().includes(q) ||
        pa.commonIssues.some((i) => i.toLowerCase().includes(q))
      );
    }
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header */}
      <div className="space-y-3 text-center max-w-3xl mx-auto">
        <span className="text-xs font-extrabold text-blue-600 uppercase tracking-wider bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
          Structured Legal Expertise
        </span>
        <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">
          Explore Legal Practice Areas
        </h1>
        <p className="text-slate-600 text-sm leading-relaxed">
          Counsel organizes specialized legal counsel across 10 core practice groups. Find attorneys experienced in your specific legal matter.
        </p>
      </div>

      {/* Category Switcher & Search Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-2xs space-y-4 max-w-4xl mx-auto">
        <div className="relative flex items-center">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by practice area or legal matter (e.g. 'M&A', 'GDPR', 'Patents', 'Divorce')..."
            className="w-full bg-slate-50 text-slate-900 text-sm font-semibold rounded-xl pl-10 pr-4 py-2.5 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all placeholder:text-slate-400"
          />
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2 pt-1 border-t border-slate-100">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-1.5 text-xs font-bold rounded-xl transition-all cursor-pointer ${
                selectedCategory === cat
                  ? "bg-slate-900 text-white shadow-xs"
                  : "bg-slate-100 text-slate-600 hover:text-slate-900 hover:bg-slate-200"
              }`}
            >
              {cat === "all" ? "All Categories" : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Practice Area Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-4">
        {filteredAreas.map((pa) => (
          <PracticeAreaCard key={pa.id} practiceArea={pa} />
        ))}
      </div>
    </div>
  );
}
