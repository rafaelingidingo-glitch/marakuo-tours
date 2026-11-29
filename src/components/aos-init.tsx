"use client";

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

/**
 * Initializes AOS (Animate On Scroll) once on the client.
 * Global settings tuned for a lightweight, premium feel.
 */
export function AosInit() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: "ease-out-cubic",
      offset: 80,
      delay: 0,
      once: true,
      disableMutationObserver: false,
    });

    // Recalculate anchor positions once all images/fonts are ready.
    const refresh = () => AOS.refresh();
    window.addEventListener("load", refresh);
    return () => {
      window.removeEventListener("load", refresh);
      AOS.refreshHard();
    };
  }, []);

  return null;
}
