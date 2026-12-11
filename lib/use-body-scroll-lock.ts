"use client";

import { useEffect } from "react";

// Reference count so stacked overlays (menu → dialog) don't unlock each other.
let lockCount = 0;
let savedOverflow = "";

/** Prevents the page behind an overlay from scrolling while `locked` is true. */
export function useBodyScrollLock(locked: boolean) {
  useEffect(() => {
    if (!locked) return;
    if (lockCount === 0) {
      savedOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
    }
    lockCount += 1;
    return () => {
      lockCount -= 1;
      if (lockCount === 0) document.body.style.overflow = savedOverflow;
    };
  }, [locked]);
}
