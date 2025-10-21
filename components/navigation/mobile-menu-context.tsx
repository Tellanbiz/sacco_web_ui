"use client";

import React, { createContext, useContext, ReactNode } from "react";

interface MobileMenuContextType {
  mobileMenuButton: ReactNode;
}

const MobileMenuContext = createContext<MobileMenuContextType | undefined>(undefined);

export function MobileMenuProvider({
  children,
  mobileMenuButton,
}: {
  children: ReactNode;
  mobileMenuButton: ReactNode;
}) {
  return (
    <MobileMenuContext.Provider value={{ mobileMenuButton }}>
      {children}
    </MobileMenuContext.Provider>
  );
}

export function useMobileMenu() {
  const context = useContext(MobileMenuContext);
  return context;
}
