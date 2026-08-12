"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

interface UseTypewriterOptions {
  words: readonly string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseDuration?: number;
  /** When false, the effect doesn't start yet and `text` stays empty — lets a caller delay the entrance until it's actually visible (e.g. behind a page loader). */
  enabled?: boolean;
}

export function useTypewriter({
  words,
  typingSpeed = 75,
  deletingSpeed = 35,
  pauseDuration = 1600,
  enabled = true,
}: UseTypewriterOptions) {
  const reducedMotion = useReducedMotion();
  const [text, setText] = useState("");
  const wordsRef = useRef(words);

  useEffect(() => {
    wordsRef.current = words;
  });

  useEffect(() => {
    if (!enabled) return;
    let cancelled = false;
    let timeoutId: ReturnType<typeof setTimeout>;

    if (reducedMotion) {
      let index = 0;
      const tick = () => {
        if (cancelled) return;
        setText(wordsRef.current[index]);
        index = (index + 1) % wordsRef.current.length;
        timeoutId = setTimeout(tick, pauseDuration + 900);
      };
      timeoutId = setTimeout(tick, 0);
      return () => {
        cancelled = true;
        clearTimeout(timeoutId);
      };
    }

    let wordIndex = 0;
    let charCount = 0;
    let phase: "typing" | "pausing" | "deleting" = "typing";

    const tick = () => {
      if (cancelled) return;
      const currentWord = wordsRef.current[wordIndex];

      if (phase === "typing") {
        charCount += 1;
        setText(currentWord.slice(0, charCount));
        if (charCount >= currentWord.length) {
          phase = "pausing";
          timeoutId = setTimeout(tick, pauseDuration);
        } else {
          timeoutId = setTimeout(tick, typingSpeed);
        }
        return;
      }

      if (phase === "pausing") {
        phase = "deleting";
        timeoutId = setTimeout(tick, deletingSpeed);
        return;
      }

      // deleting
      charCount -= 1;
      setText(currentWord.slice(0, charCount));
      if (charCount <= 0) {
        wordIndex = (wordIndex + 1) % wordsRef.current.length;
        phase = "typing";
      }
      timeoutId = setTimeout(tick, deletingSpeed);
    };

    timeoutId = setTimeout(tick, typingSpeed);

    return () => {
      cancelled = true;
      clearTimeout(timeoutId);
    };
  }, [reducedMotion, pauseDuration, typingSpeed, deletingSpeed, enabled]);

  return { text, isReducedMotion: reducedMotion };
}
