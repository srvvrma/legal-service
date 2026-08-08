import { Briefcase, Check, Filter, Globe, MapPin, RotateCcw, Scale, ShieldCheck, X } from "lucide-react";
import React from "react";
import { PRACTICE_AREAS } from "../../data/practiceAreas";
import { LawyerFilterState } from "../../types/filter";
import { cn } from "../../utils/cn";
import { Button } from "../ui/Button";
import { CustomSelect } from "../ui/CustomSelect";

export interface FilterPanelProps {
  filters: LawyerFilterState;
  onUpdateFilter: <K extends keyof LawyerFilterState>(key: K, value: LawyerFilterState[K]) => void;
  onResetFilters: () => void;
  activeFilterCount: number;
  className?: string;
  isMobileDrawer?: boolean;
  onCloseMobileDrawer?: () => void;
}

export const FilterPanel: React.FC<FilterPanelProps> = ({
  filters,
  onUpdateFilter,
  onResetFilters,
  activeFilterCount,
  className,
  isMobileDrawer = false,
  onCloseMobileDrawer,
}) => {
  const practiceAreaOptions = [
    { value: "all", label: "All Practice Areas" },
    ...PRACTICE_AREAS.map((pa) => ({ value: pa.title, label: pa.title })),
  ];

  const locationOptions = [
    { value: "all", label: "All Global Locations" },
    { value: "New York", label: "New York, US" },
    { value: "London", label: "London, UK" },
    { value: "San Francisco", label: "San Francisco, US" },
    { value: "Chicago", label: "Chicago, US" },
    { value: "Boston", label: "Boston, US" },
    { value: "Amsterdam", label: "Amsterdam, NL" },
    { value: "Lisbon", label: "Lisbon, PT" },
    { value: "Edinburgh", label: "Edinburgh, UK" },
  ];

  const experienceOptions = [
    { value: "all", label: "Any Experience Level" },
    { value: "1-5", label: "1 to 5 Years Experience" },
    { value: "5-10", label: "5 to 10 Years Experience" },
    { value: "10-15", label: "10 to 15 Years Experience" },
    { value: "15+", label: "15+ Years Senior Counsel" },
  ];

  const languageOptions = [
    { value: "all", label: "All Languages" },
    { value: "English", label: "English" },
    { value: "French", label: "French" },
    { value: "German", label: "German" },
    { value: "Spanish", label: "Spanish" },
    { value: "Dutch", label: "Dutch" },
    { value: "Portuguese", label: "Portuguese" },
    { value: "Mandarin", label: "Mandarin" },
  ];

  return (
    <div className={cn("bg-white rounded-2xl border border-slate-200 p-5 space-y-6 shadow-2xs", className)}>
      {/* Filter Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-200">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-blue-600" />
          <h3 className="font-extrabold text-slate-900 text-base tracking-tight">Filter Attorneys</h3>
          {activeFilterCount > 0 && (
            <span className="bg-blue-100 text-blue-800 text-xs font-extrabold px-2 py-0.5 rounded-full">
              {activeFilterCount}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {activeFilterCount > 0 && (
            <button
              onClick={onResetFilters}
              className="text-xs text-slate-500 hover:text-slate-900 flex items-center gap-1 font-medium transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" /> Reset
            </button>
          )}
          {isMobileDrawer && onCloseMobileDrawer && (
            <button onClick={onCloseMobileDrawer} className="p-1 text-slate-400 hover:text-slate-800">
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      {/* 1. Practice Area Filter */}
      <div className="space-y-2">
        <CustomSelect
          label="Practice Area"
          icon={Scale}
          options={practiceAreaOptions}
          value={filters.practiceArea}
          onChange={(val) => onUpdateFilter("practiceArea", val)}
        />
      </div>

      {/* 2. Location Filter */}
      <div className="space-y-2">
        <CustomSelect
          label="Location / Jurisdiction"
          icon={MapPin}
          options={locationOptions}
          value={filters.location}
          onChange={(val) => onUpdateFilter("location", val)}
        />
      </div>

      {/* 3. Experience Level */}
      <div className="space-y-2">
        <CustomSelect
          label="Experience Level"
          icon={Briefcase}
          options={experienceOptions}
          value={filters.experienceLevel}
          onChange={(val) => onUpdateFilter("experienceLevel", val as any)}
        />
      </div>

      {/* 4. Spoken Languages */}
      <div className="space-y-2">
        <CustomSelect
          label="Spoken Languages"
          icon={Globe}
          options={languageOptions}
          value={filters.language}
          onChange={(val) => onUpdateFilter("language", val)}
        />
      </div>

      {/* 5. Verified Credentials Toggle */}
      <div className="pt-3 border-t border-slate-200">
        <label
          onClick={() => onUpdateFilter("verifiedOnly", !filters.verifiedOnly)}
          className="flex items-center justify-between text-xs font-bold text-slate-800 cursor-pointer select-none py-1 group"
        >
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Verified Bar Credentials Only</span>
          </div>
          <div
            className={cn(
              "w-5 h-5 rounded-md border flex items-center justify-center transition-colors",
              filters.verifiedOnly
                ? "bg-blue-600 border-blue-600 text-white"
                : "bg-slate-50 border-slate-300 group-hover:border-slate-400"
            )}
          >
            {filters.verifiedOnly && <Check className="w-3.5 h-3.5 text-white stroke-[3]" />}
          </div>
        </label>
      </div>

      {/* Mobile Drawer Submit */}
      {isMobileDrawer && onCloseMobileDrawer && (
        <div className="pt-4 border-t border-slate-200">
          <Button
            variant="primary"
            size="md"
            className="w-full justify-center font-bold rounded-xl"
            onClick={onCloseMobileDrawer}
          >
            Apply Filters ({activeFilterCount})
          </Button>
        </div>
      )}
    </div>
  );
};
