"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

type TypingTextProps = {
  words: string[];
  className?: string;
};

export function TypingText({ words, className }: TypingTextProps) {
  const [wordIndex, setWordIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[wordIndex % words.length];
    const typingSpeed = deleting ? 45 : 85;
    const pause = !deleting && displayText === currentWord ? 1100 : deleting && displayText === "" ? 250 : typingSpeed;

    const timer = window.setTimeout(() => {
      if (!deleting) {
        const next = currentWord.slice(0, displayText.length + 1);
        setDisplayText(next);
        if (next === currentWord) {
          setDeleting(true);
        }
      } else {
        const next = currentWord.slice(0, Math.max(displayText.length - 1, 0));
        setDisplayText(next);
        if (next === "") {
          setDeleting(false);
          setWordIndex((value) => (value + 1) % words.length);
        }
      }
    }, pause);

    return () => window.clearTimeout(timer);
  }, [deleting, displayText, wordIndex, words]);

  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <span className="bg-gradient-to-r from-sky-200 via-indigo-200 to-white bg-clip-text text-transparent">
        {displayText}
      </span>
      <span className="inline-block h-6 w-px animate-pulse bg-sky-300/90" aria-hidden />
    </span>
  );
}
