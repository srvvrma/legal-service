import React, { createContext, useContext, useEffect, useState } from "react";

interface SavedLawyersContextType {
  savedLawyerIds: string[];
  toggleSaveLawyer: (lawyerId: string) => void;
  isLawyerSaved: (lawyerId: string) => boolean;
  clearSavedLawyers: () => void;
  savedCount: number;
}

const SavedLawyersContext = createContext<SavedLawyersContextType | undefined>(undefined);

const STORAGE_KEY = "counsel_saved_lawyers_v1";

export const SavedLawyersProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [savedLawyerIds, setSavedLawyerIds] = useState<string[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setSavedLawyerIds(JSON.parse(stored));
      }
    } catch (error) {
      console.error("Failed to load saved lawyers from localStorage", error);
    } finally {
      setIsInitialized(true);
    }
  }, []);

  useEffect(() => {
    if (!isInitialized) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedLawyerIds));
    } catch (error) {
      console.error("Failed to save lawyers to localStorage", error);
    }
  }, [savedLawyerIds, isInitialized]);

  const toggleSaveLawyer = (lawyerId: string) => {
    setSavedLawyerIds((prev) =>
      prev.includes(lawyerId) ? prev.filter((id) => id !== lawyerId) : [...prev, lawyerId]
    );
  };

  const isLawyerSaved = (lawyerId: string) => savedLawyerIds.includes(lawyerId);

  const clearSavedLawyers = () => setSavedLawyerIds([]);

  return (
    <SavedLawyersContext.Provider
      value={{
        savedLawyerIds,
        toggleSaveLawyer,
        isLawyerSaved,
        clearSavedLawyers,
        savedCount: savedLawyerIds.length,
      }}
    >
      {children}
    </SavedLawyersContext.Provider>
  );
};

export const useSavedLawyers = () => {
  const context = useContext(SavedLawyersContext);
  if (!context) {
    throw new Error("useSavedLawyers must be used within a SavedLawyersProvider");
  }
  return context;
};
