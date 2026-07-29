"use client";

import { useState, useEffect, useCallback, useId } from "react";
import styles from "./TypewriterHeading.module.css";

interface TypewriterHeadingProps {
  /** The text(s) to type. If an array is given, cycles through with erase + retype. */
  text: string | string[];
  /** Additional class names forwarded to the container element. */
  className?: string;
  /** Typing speed in ms per character. Default 60. */
  speed?: number;
  /** Erase speed in ms per character (only used when cycling through an array). Default 30. */
  eraseSpeed?: number;
  /** Pause in ms after a full string is typed before erasing (only for arrays). Default 2000. */
  pause?: number;
  /** Tag to render. Default "h1". */
  as?: "h1" | "h2" | "h3" | "h4" | "span" | "p";
}

export function TypewriterHeading({
  text,
  className = "",
  speed = 60,
  eraseSpeed = 30,
  pause = 2000,
  as: Tag = "h1",
}: TypewriterHeadingProps) {
  const strings = Array.isArray(text) ? text : [text];
  const [displayed, setDisplayed] = useState("");
  const [phase, setPhase] = useState<"typing" | "waiting" | "erasing">("typing");
  const [stringIndex, setStringIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const id = useId();

  // Detect prefers-reduced-motion on mount
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  // If reduced motion, show full text immediately
  useEffect(() => {
    if (reducedMotion) {
      setDisplayed(strings[0]);
    }
  }, [reducedMotion, strings]);

  const currentString = strings[stringIndex];

  const advance = useCallback(() => {
    if (reducedMotion) return;

    if (phase === "typing") {
      if (charIndex < currentString.length) {
        setCharIndex((i) => i + 1);
        setDisplayed(currentString.slice(0, charIndex + 1));
      } else {
        // Done typing — if only one string, stay; if multiple, wait then erase
        if (strings.length > 1) {
          setPhase("waiting");
        }
        // If only one string, we just stay in "typing" phase with full text
      }
    } else if (phase === "waiting") {
      // handled by timeout below
    } else if (phase === "erasing") {
      if (charIndex > 0) {
        setCharIndex((i) => i - 1);
        setDisplayed(currentString.slice(0, charIndex - 1));
      } else {
        // Move to next string
        const nextIndex = (stringIndex + 1) % strings.length;
        setStringIndex(nextIndex);
        setPhase("typing");
      }
    }
  }, [phase, charIndex, currentString, strings, stringIndex, reducedMotion]);

  useEffect(() => {
    if (reducedMotion) return;

    let timer: ReturnType<typeof setTimeout>;

    if (phase === "typing" && charIndex < currentString.length) {
      timer = setTimeout(advance, speed);
    } else if (phase === "typing" && charIndex >= currentString.length && strings.length > 1) {
      // Finished typing, start waiting
      timer = setTimeout(() => setPhase("erasing"), pause);
    } else if (phase === "erasing" && charIndex > 0) {
      timer = setTimeout(advance, eraseSpeed);
    } else if (phase === "erasing" && charIndex === 0) {
      // Move to next string
      const nextIndex = (stringIndex + 1) % strings.length;
      setStringIndex(nextIndex);
      setPhase("typing");
    }

    return () => clearTimeout(timer);
  }, [phase, charIndex, currentString, strings, stringIndex, speed, eraseSpeed, pause, advance, reducedMotion]);

  // Reset when text prop changes
  useEffect(() => {
    setDisplayed("");
    setCharIndex(0);
    setStringIndex(0);
    setPhase("typing");
  }, [text]);

  // Determine the full text to reserve space (for arrays, use the longest string)
  const fullText = strings.reduce((a, b) => (a.length >= b.length ? a : b));

  const showCaret = !reducedMotion;

  // For reduced motion, render simply with full text and no animation wrapper
  if (reducedMotion) {
    return (
      <Tag className={className}>
        {strings[0]}
        {showCaret && (
          <span className={styles.caret} aria-hidden="true">
            |
          </span>
        )}
      </Tag>
    );
  }

  return (
    <div className={styles.wrapper} role="heading" aria-level={Tag === "h1" ? 1 : Tag === "h2" ? 2 : Tag === "h3" ? 3 : Tag === "h4" ? 4 : undefined} aria-label={currentString}>
      {/* Ghost element — invisible, reserves the final rendered height */}
      <Tag className={`${className} ${styles.ghost}`} aria-hidden="true">
        {fullText}
      </Tag>

      {/* Animated element — overlaid on top of the ghost */}
      <Tag className={`${className} ${styles.animated}`}>
        {displayed}
        {showCaret && (
          <span className={styles.caret} aria-hidden="true">
            |
          </span>
        )}
      </Tag>
    </div>
  );
}
