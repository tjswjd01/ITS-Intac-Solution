"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export default function HomeReveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const elementRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (
      reducedMotion ||
      typeof IntersectionObserver === "undefined" ||
      element.getBoundingClientRect().top < window.innerHeight * 0.95
    ) {
      setReady(true);
      setVisible(true);
      return;
    }

    setVisible(false);
    setReady(true);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setVisible(true);
        observer.disconnect();
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={elementRef}
      className={className}
      style={{
        opacity: ready && !visible ? 0 : 1,
        transform: ready && !visible ? "translateY(18px)" : "translateY(0)",
        transition: `opacity 620ms ease-out ${delay}s, transform 620ms ease-out ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}
