"use client";

import { useEffect, useRef, useState } from "react";

type CountUpNumberProps = {
  value: number;
  suffix?: string;
  duration?: number;
  useGrouping?: boolean;
};

export default function CountUpNumber({
  value,
  suffix = "",
  duration = 1800,
  useGrouping = true,
}: CountUpNumberProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [count, setCount] = useState(0);
  const format = (number: number) =>
    number.toLocaleString("en-US", { useGrouping });

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
      setCount(value);
      return;
    }

    let frameId: number | undefined;
    let hasAnimated = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting || hasAnimated) return;

        hasAnimated = true;
        observer.disconnect();

        if (duration <= 0) {
          setCount(value);
          return;
        }

        const start = performance.now();
        const animate = (time: number) => {
          const progress = Math.min((time - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setCount(Math.round(eased * value));

          if (progress < 1) {
            frameId = requestAnimationFrame(animate);
          }
        };

        frameId = requestAnimationFrame(animate);
      },
      { threshold: 0.3 },
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      if (frameId !== undefined) cancelAnimationFrame(frameId);
    };
  }, [duration, value]);

  const accessibleValue = `${format(value)}${suffix}`;

  return (
    <span ref={ref} aria-label={accessibleValue}>
      <span aria-hidden="true">
        {format(count)}
        {suffix}
      </span>
    </span>
  );
}
