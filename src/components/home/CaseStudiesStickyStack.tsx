"use client";

import * as React from "react";
import { type HTMLMotionProps, motion } from "framer-motion";

import { cn } from "@/lib/utils";

interface CardStickyProps extends HTMLMotionProps<"div"> {
  index: number;
  incrementY?: number;
  incrementZ?: number;
  stickyTop?: number;
}

const ContainerScroll = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ children, className, style, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("relative w-full", className)}
    style={{ perspective: "1000px", ...style }}
    {...props}
  >
    {children}
  </div>
));

ContainerScroll.displayName = "CaseStudiesContainerScroll";

const CardSticky = React.forwardRef<HTMLDivElement, CardStickyProps>(
  (
    {
      index,
      incrementY = 12,
      incrementZ = 10,
      stickyTop = 112,
      children,
      className,
      style,
      ...props
    },
    ref,
  ) => (
    <motion.div
      ref={ref}
      className={cn("sticky w-full", className)}
      style={{
        top: stickyTop + index * incrementY,
        z: index * incrementZ,
        zIndex: index + 1,
        backfaceVisibility: "hidden",
        ...style,
      }}
      {...props}
    >
      {children}
    </motion.div>
  ),
);

CardSticky.displayName = "CaseStudiesCardSticky";

export { CardSticky, ContainerScroll };
