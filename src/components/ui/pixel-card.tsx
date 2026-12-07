"use client";

import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface PixelCardProps extends HTMLAttributes<HTMLDivElement> {
  delay?: number;
}

const PixelCard = ({ className, children, delay: _delay, ...props }: PixelCardProps) => (
  <div className={cn("rpg-window", className)} {...props}>
    {children}
  </div>
);

export { PixelCard };
