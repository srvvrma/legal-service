export type SortOption = "relevance" | "rating-desc" | "experience-desc" | "name-asc";

export interface LawyerFilterState {
  searchQuery: string;
  practiceArea: string;
  location: string;
  experienceLevel: "all" | "1-5" | "5-10" | "10-15" | "15+";
  language: string;
  verifiedOnly: boolean;
  sortBy: SortOption;
}
