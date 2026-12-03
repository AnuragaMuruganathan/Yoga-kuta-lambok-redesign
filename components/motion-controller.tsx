"use client";

import { useEffect } from "react";

export default function MotionController() {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion || !("IntersectionObserver" in window)) {
      elements.forEach((element) => {
        element.dataset.reveal = "visible";
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const element = entry.target as HTMLElement;
          element.dataset.reveal = "visible";
          observer.unobserve(element);
        });
      },
      { threshold: 0.16, rootMargin: "0px 0px -5% 0px" },
    );

    elements.forEach((element) => {
      const rect = element.getBoundingClientRect();
      element.dataset.reveal = rect.top < window.innerHeight * 0.9 ? "visible" : "pending";
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return null;
}
