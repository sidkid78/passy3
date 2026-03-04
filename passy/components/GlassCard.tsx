import { cn } from "@/lib/utils";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hoverable?: boolean;
}

export const GlassCard = ({ children, className, hoverable }: GlassCardProps) => (
  <div className={cn(
    "bg-white/5 backdrop-blur-2xl border border-white/5 rounded-xl transition-all duration-300 ease-in-out",
    hoverable && "hover:bg-white/10 hover:border-white/10 cursor-pointer",
    className
  )}>
    {children}
  </div>
);
