import { Filter, LayoutGrid, ListFilter, RotateCcw, Search, SlidersHorizontal, X } from "lucide-react";
import React, { useMemo, useState } from "react";
import { useSearchParams } from "react-router";
import { ConsultationModal } from "../components/lawyer/ConsultationModal";
import { FilterPanel } from "../components/lawyer/FilterPanel";
import { LawyerGrid } from "../components/lawyer/LawyerGrid";
import { Button } from "../components/ui/Button";
import { CustomSelect } from "../components/ui/CustomSelect";
import { LAWYERS } from "../data/lawyers";
import { useLawyerFilter } from "../hooks/useLawyerFilter";
import { Lawyer } from "../types/lawyer";

export function meta() {
  return [
    { title: "Search Verified Attorneys & Legal Counsel | Counsel" },
    { name: "description", content: "Search verified corporate attorneys, IP litigation experts, and private counsel across US, UK, and European jurisdictions." },
  ];
}

export default function LawyersPage() {
  const [searchParams] = useSearchParams();

  const initialPractice = searchParams.get("practiceArea") || "all";
  const initialLocation = searchParams.get("location") || searchParams.get("city") || "all";
  const initialQuery = searchParams.get("q") || "";

  const {
    filters,
    updateFilter,
    resetFilters,
    activeFilterCount,
    filteredLawyers,
  } = useLawyerFilter(LAWYERS, {
    practiceArea: initialPractice,
    location: initialLocation,
    searchQuery: initialQuery,
  });

  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [selectedLawyer, setSelectedLawyer] = useState<Lawyer | null>(null);
  const [isConsultationModalOpen, setIsConsultationModalOpen] = useState(false);

  const handleBookConsultation = (lawyer: Lawyer) => {
    setSelectedLawyer(lawyer);
    setIsConsultationModalOpen(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Page Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
          Search Verified Legal Professionals
        </h1>
        <p className="text-slate-600 text-sm max-w-3xl">
          Browse credentials, bar admissions, representative deal experience, and verified client reviews across legal jurisdictions.
        </p>
      </div>

      {/* Main Search Bar Card */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-2xs space-y-3">
        <div className="relative flex items-center">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
          <input
            type="text"
            value={filters.searchQuery}
            onChange={(e) => updateFilter("searchQuery", e.target.value)}
            placeholder="Search by attorney name, law firm, practice area, or legal topic (e.g. 'Eleanor Vance', 'GDPR', 'M&A')..."
            className="w-full bg-slate-50 text-slate-900 text-sm font-semibold rounded-xl pl-10 pr-4 py-2.5 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all placeholder:text-slate-400 placeholder:font-normal"
          />
        </div>
      </div>

      {/* Control Bar: Count, Sort, Mobile Trigger, View Toggle */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div className="flex items-center gap-3">
          <span className="text-sm font-extrabold text-slate-900">
            {filteredLawyers.length} {filteredLawyers.length === 1 ? "Attorney" : "Attorneys"} Available
          </span>
          {activeFilterCount > 0 && (
            <span className="bg-blue-100 text-blue-800 text-xs font-bold px-2.5 py-0.5 rounded-full">
              {activeFilterCount} Active Filters
            </span>
          )}
        </div>

        <div className="flex items-center gap-3">
          {/* Sort Selector */}
          <div className="w-48">
            <CustomSelect
              size="sm"
              options={[
                { value: "relevance", label: "Sort: Relevance" },
                { value: "rating-desc", label: "Highest Rated" },
                { value: "experience-desc", label: "Most Experienced" },
                { value: "name-asc", label: "Name: A-Z" },
              ]}
              value={filters.sortBy}
              onChange={(val) => updateFilter("sortBy", val as any)}
            />
          </div>

          {/* Mobile Filter Trigger Button */}
          <Button
            variant="outline"
            size="sm"
            className="lg:hidden flex items-center gap-1.5"
            onClick={() => setMobileFilterOpen(true)}
          >
            <SlidersHorizontal className="w-4 h-4 text-blue-600" />
            <span>Filters ({activeFilterCount})</span>
          </Button>

          {/* Grid vs List View Toggle */}
          <div className="hidden sm:flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200">
            <button
              onClick={() => setViewMode("grid")}
              className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                viewMode === "grid" ? "bg-white text-slate-900 shadow-2xs font-bold" : "text-slate-500 hover:text-slate-900"
              }`}
              title="Grid View"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                viewMode === "list" ? "bg-white text-slate-900 shadow-2xs font-bold" : "text-slate-500 hover:text-slate-900"
              }`}
              title="List View"
            >
              <ListFilter className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Active Filter Tag Bar */}
      {activeFilterCount > 0 && (
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Active:</span>

          {filters.practiceArea !== "all" && (
            <span className="inline-flex items-center gap-1 text-xs bg-slate-900 text-white px-2.5 py-1 rounded-full font-medium">
              Practice: {filters.practiceArea}
              <button onClick={() => updateFilter("practiceArea", "all")} className="hover:text-blue-300">
                <X className="w-3 h-3" />
              </button>
            </span>
          )}

          {filters.location !== "all" && (
            <span className="inline-flex items-center gap-1 text-xs bg-slate-900 text-white px-2.5 py-1 rounded-full font-medium">
              Location: {filters.location}
              <button onClick={() => updateFilter("location", "all")} className="hover:text-blue-300">
                <X className="w-3 h-3" />
              </button>
            </span>
          )}

          {filters.experienceLevel !== "all" && (
            <span className="inline-flex items-center gap-1 text-xs bg-slate-900 text-white px-2.5 py-1 rounded-full font-medium">
              Exp: {filters.experienceLevel} Yrs
              <button onClick={() => updateFilter("experienceLevel", "all")} className="hover:text-blue-300">
                <X className="w-3 h-3" />
              </button>
            </span>
          )}

          {filters.language !== "all" && (
            <span className="inline-flex items-center gap-1 text-xs bg-slate-900 text-white px-2.5 py-1 rounded-full font-medium">
              Lang: {filters.language}
              <button onClick={() => updateFilter("language", "all")} className="hover:text-blue-300">
                <X className="w-3 h-3" />
              </button>
            </span>
          )}

          {filters.verifiedOnly && (
            <span className="inline-flex items-center gap-1 text-xs bg-emerald-700 text-white px-2.5 py-1 rounded-full font-medium">
              Verified Only
              <button onClick={() => updateFilter("verifiedOnly", false)} className="hover:text-emerald-200">
                <X className="w-3 h-3" />
              </button>
            </span>
          )}

          <button
            onClick={resetFilters}
            className="text-xs text-blue-600 hover:text-blue-700 font-extrabold ml-1 flex items-center gap-1 cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" /> Clear All
          </button>
        </div>
      )}

      {/* Main Content Layout: Sidebar Filter + Lawyer Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Desktop Filter Panel Sidebar */}
        <div className="hidden lg:block lg:col-span-1">
          <FilterPanel
            filters={filters}
            onUpdateFilter={updateFilter}
            onResetFilters={resetFilters}
            activeFilterCount={activeFilterCount}
          />
        </div>

        {/* Lawyer Results Grid */}
        <div className="lg:col-span-3">
          <LawyerGrid
            lawyers={filteredLawyers}
            onBookConsultation={handleBookConsultation}
            viewMode={viewMode}
          />
        </div>
      </div>

      {/* Mobile Drawer Filter */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 flex bg-slate-950/70 backdrop-blur-sm lg:hidden animate-in fade-in-50">
          <div className="w-full max-w-xs bg-white h-full p-4 overflow-y-auto ml-auto">
            <FilterPanel
              filters={filters}
              onUpdateFilter={updateFilter}
              onResetFilters={resetFilters}
              activeFilterCount={activeFilterCount}
              isMobileDrawer
              onCloseMobileDrawer={() => setMobileFilterOpen(false)}
            />
          </div>
        </div>
      )}

      {/* Consultation Request Modal */}
      <ConsultationModal
        isOpen={isConsultationModalOpen}
        onClose={() => setIsConsultationModalOpen(false)}
        selectedLawyer={selectedLawyer}
      />
    </div>
  );
}
