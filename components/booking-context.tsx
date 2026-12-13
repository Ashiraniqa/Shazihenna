"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { scrollToId } from "@/lib/utils";

type BookingContextValue = {
  selectedPackageId: string;
  selectPackage: (packageId: string) => void;
  clearSelection: () => void;
};

const BookingContext = createContext<BookingContextValue | null>(null);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [selectedPackageId, setSelectedPackageId] = useState("");

  const selectPackage = useCallback((packageId: string) => {
    setSelectedPackageId(packageId);
    window.setTimeout(() => scrollToId("booking"), 60);
  }, []);

  const clearSelection = useCallback(() => setSelectedPackageId(""), []);

  const value = useMemo(
    () => ({ selectedPackageId, selectPackage, clearSelection }),
    [selectedPackageId, selectPackage, clearSelection],
  );

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
}

export function useBooking() {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error("useBooking must be used inside BookingProvider");
  }
  return context;
}
