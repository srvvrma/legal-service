import { Bookmark, RotateCcw, Scale, Search, Trash2 } from "lucide-react";
import React, { useState } from "react";
import { Link } from "react-router";
import { ConsultationModal } from "../components/lawyer/ConsultationModal";
import { LawyerGrid } from "../components/lawyer/LawyerGrid";
import { Button } from "../components/ui/Button";
import { useSavedLawyers } from "../context/SavedLawyersContext";
import { LAWYERS } from "../data/lawyers";
import { Lawyer } from "../types/lawyer";

export function meta() {
  return [
    { title: "Bookmarked Attorneys & Shortlist | Counsel" },
    { name: "description", content: "View your saved legal professionals and schedule strategy consultations." },
  ];
}

export default function SavedLawyersPage() {
  const { savedLawyerIds, clearSavedLawyers, savedCount } = useSavedLawyers();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLawyer, setSelectedLawyer] = useState<Lawyer | null>(null);
  const [isConsultationModalOpen, setIsConsultationModalOpen] = useState(false);

  const savedLawyers = LAWYERS.filter((l) => savedLawyerIds.includes(l.id));

  const filteredLawyers = savedLawyers.filter((lawyer) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      lawyer.name.toLowerCase().includes(q) ||
      lawyer.firm.toLowerCase().includes(q) ||
      lawyer.primaryPracticeArea.toLowerCase().includes(q) ||
      lawyer.location.toLowerCase().includes(q)
    );
  });

  const handleBookConsultation = (lawyer: Lawyer) => {
    setSelectedLawyer(lawyer);
    setIsConsultationModalOpen(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <Bookmark className="w-6 h-6 text-blue-600 fill-blue-600/20" />
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              Bookmarked Attorneys Shortlist
            </h1>
          </div>
          <p className="text-slate-600 text-sm mt-1">
            {savedCount} {savedCount === 1 ? "attorney" : "attorneys"} saved to your local browser shortlist.
          </p>
        </div>

        {savedCount > 0 && (
          <Button
            variant="outline"
            size="sm"
            onClick={clearSavedLawyers}
            className="text-rose-600 border-rose-200 hover:bg-rose-50 self-start sm:self-auto"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear Shortlist</span>
          </Button>
        )}
      </div>

      {savedCount === 0 ? (
        /* Empty State */
        <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center space-y-5 max-w-xl mx-auto my-12 shadow-2xs">
          <div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 mx-auto flex items-center justify-center font-bold text-2xl border border-blue-100">
            <Bookmark className="w-8 h-8 text-blue-600" />
          </div>
          <div className="space-y-2">
            <h3 className="text-2xl font-extrabold text-slate-900">Your Shortlist is Empty</h3>
            <p className="text-slate-500 text-sm leading-relaxed">
              Explore Counsel's verified attorneys across Corporate, IP, Employment, Tax, and Real Estate law and bookmark profiles for easy access.
            </p>
          </div>
          <div className="pt-2">
            <Link to="/lawyers">
              <Button variant="primary" size="md" className="font-bold rounded-xl shadow-md">
                Browse Verified Attorneys
              </Button>
            </Link>
          </div>
        </div>
      ) : (
        /* Saved Lawyers List */
        <div className="space-y-6">
          <div className="bg-white rounded-2xl p-3 border border-slate-200 shadow-2xs max-w-md">
            <div className="relative flex items-center">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter saved attorneys..."
                className="w-full bg-slate-50 text-slate-900 text-xs font-semibold rounded-xl pl-10 pr-4 py-2 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
          </div>

          <LawyerGrid
            lawyers={filteredLawyers}
            onBookConsultation={handleBookConsultation}
            viewMode="grid"
          />
        </div>
      )}

      {/* Consultation Modal */}
      <ConsultationModal
        isOpen={isConsultationModalOpen}
        onClose={() => setIsConsultationModalOpen(false)}
        selectedLawyer={selectedLawyer}
      />
    </div>
  );
}
