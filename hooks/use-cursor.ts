"use client";

import { createContext, useContext } from "react";

export type CursorVariant = "default" | "hover" | "view" | "text" | "hidden";

export interface CursorContextValue {
  variant: CursorVariant;
  setVariant: (variant: CursorVariant) => void;
}

export const CursorContext = createContext<CursorContextValue>({
  variant: "default",
  setVariant: () => {},
});

export function useCursor() {
  return useContext(CursorContext);
}
