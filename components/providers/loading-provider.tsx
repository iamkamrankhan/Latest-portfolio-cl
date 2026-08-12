"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { AnimatePresence } from "motion/react";
import { useLoadingProgress } from "@/hooks/use-loading-progress";
import { PageLoader } from "@/components/ui/PageLoader";

interface LoadingContextValue {
  isLoaded: boolean;
}

const LoadingContext = createContext<LoadingContextValue>({ isLoaded: true });

export function useIsLoaded() {
  return useContext(LoadingContext).isLoaded;
}

const EXIT_PAUSE_MS = 400;

export function LoadingProvider({ children }: { children: React.ReactNode }) {
  const { progress, isComplete } = useLoadingProgress();
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (!isComplete) return;
    const timer = setTimeout(() => setIsLoaded(true), EXIT_PAUSE_MS);
    return () => clearTimeout(timer);
  }, [isComplete]);

  useEffect(() => {
    document.documentElement.style.overflow = isLoaded ? "" : "hidden";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [isLoaded]);

  return (
    <LoadingContext.Provider value={{ isLoaded }}>
      <AnimatePresence>{!isLoaded && <PageLoader progress={progress} />}</AnimatePresence>
      {children}
    </LoadingContext.Provider>
  );
}
