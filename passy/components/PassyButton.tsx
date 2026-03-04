"use client";

import { motion, HTMLMotionProps } from "framer-motion";
import { Sparkles } from "lucide-react";
import { cn } from "../lib/utils";

interface PassyButtonProps extends HTMLMotionProps<"button"> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
  isAI?: boolean;
}

export const PassyButton = ({ children, variant = 'primary', isAI, className, ...props }: PassyButtonProps) => (
  <motion.button
    whileHover={{ scale: 1.02 }}
    whileTap={{ scale: 0.98 }}
    className={cn(
      "px-6 py-3 rounded-lg border transition-all duration-300 flex items-center justify-center gap-2 font-medium",
      variant === 'primary' ? "bg-primary/20 border-primary/20 text-primary hover:bg-primary/30" : "bg-white/5 border-white/10 text-white hover:bg-white/10",
      isAI && "shadow-ai-glow border-primary/40",
      className
    )}
    {...props}
  >
    {isAI && <Sparkles size={18} className="animate-pulse" />}
    {children}
  </motion.button>
);
