import React from "react";
import { createContext, useCallback, useContext, useMemo, useState } from "react";

const AppointmentContext = createContext(null);

export function AppointmentProvider({ children }) {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const chooseProduct = useCallback((product) => setSelectedProduct(product), []);
  const clearProduct = useCallback(() => setSelectedProduct(null), []);
  const value = useMemo(() => ({ selectedProduct, chooseProduct, clearProduct }), [selectedProduct, chooseProduct, clearProduct]);
  return <AppointmentContext.Provider value={value}>{children}</AppointmentContext.Provider>;
}

export function useAppointment() {
  const context = useContext(AppointmentContext);
  if (!context) throw new Error("useAppointment must be used inside AppointmentProvider");
  return context;
}
