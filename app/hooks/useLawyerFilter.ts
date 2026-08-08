import { useMemo, useState } from "react";
import { Lawyer } from "../types/lawyer";
import { LawyerFilterState } from "../types/filter";

export const DEFAULT_LAWYER_FILTERS: LawyerFilterState = {
  searchQuery: "",
  practiceArea: "all",
  location: "all",
  experienceLevel: "all",
  language: "all",
  verifiedOnly: false,
  sortBy: "relevance",
};

export function useLawyerFilter(initialLawyers: Lawyer[], initialFilterParams?: Partial<LawyerFilterState>) {
  const [filters, setFilters] = useState<LawyerFilterState>({
    ...DEFAULT_LAWYER_FILTERS,
    ...initialFilterParams,
  });

  const updateFilter = <K extends keyof LawyerFilterState>(key: K, value: LawyerFilterState[K]) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const resetFilters = () => {
    setFilters(DEFAULT_LAWYER_FILTERS);
  };

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filters.searchQuery.trim() !== "") count++;
    if (filters.practiceArea !== "all") count++;
    if (filters.location !== "all") count++;
    if (filters.experienceLevel !== "all") count++;
    if (filters.language !== "all") count++;
    if (filters.verifiedOnly) count++;
    return count;
  }, [filters]);

  const filteredLawyers = useMemo(() => {
    return initialLawyers.filter((lawyer) => {
      // 1. Text Search Query
      if (filters.searchQuery.trim()) {
        const query = filters.searchQuery.toLowerCase();
        const matchesName = lawyer.name.toLowerCase().includes(query);
        const matchesFirm = lawyer.firm.toLowerCase().includes(query);
        const matchesBio = lawyer.biography.toLowerCase().includes(query);
        const matchesLocation = lawyer.location.toLowerCase().includes(query);
        const matchesPractice = lawyer.practiceAreas.some((pa) => pa.toLowerCase().includes(query));
        const matchesSpec = lawyer.specializations.some((s) => s.toLowerCase().includes(query));
        if (!matchesName && !matchesFirm && !matchesBio && !matchesLocation && !matchesPractice && !matchesSpec) {
          return false;
        }
      }

      // 2. Practice Area Filter
      if (filters.practiceArea !== "all") {
        const target = filters.practiceArea.toLowerCase();
        const hasPractice = lawyer.practiceAreas.some((pa) => pa.toLowerCase().includes(target)) ||
                            lawyer.primaryPracticeArea.toLowerCase().includes(target);
        if (!hasPractice) return false;
      }

      // 3. Location Filter
      if (filters.location !== "all") {
        if (!lawyer.city.toLowerCase().includes(filters.location.toLowerCase()) &&
            !lawyer.location.toLowerCase().includes(filters.location.toLowerCase())) {
          return false;
        }
      }

      // 4. Experience Level
      if (filters.experienceLevel !== "all") {
        const exp = lawyer.yearsExperience;
        if (filters.experienceLevel === "1-5" && (exp < 1 || exp > 5)) return false;
        if (filters.experienceLevel === "5-10" && (exp < 5 || exp > 10)) return false;
        if (filters.experienceLevel === "10-15" && (exp < 10 || exp > 15)) return false;
        if (filters.experienceLevel === "15+" && exp < 15) return false;
      }

      // 5. Language
      if (filters.language !== "all") {
        if (!lawyer.languages.some((l) => l.toLowerCase() === filters.language.toLowerCase())) {
          return false;
        }
      }

      // 6. Verified Only
      if (filters.verifiedOnly && !lawyer.verified) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      if (filters.sortBy === "rating-desc") return b.rating - a.rating;
      if (filters.sortBy === "experience-desc") return b.yearsExperience - a.yearsExperience;
      if (filters.sortBy === "name-asc") return a.name.localeCompare(b.name);
      return 0; // Default relevance
    });
  }, [initialLawyers, filters]);

  return {
    filters,
    updateFilter,
    resetFilters,
    activeFilterCount,
    filteredLawyers,
  };
}
