import { cn } from "../lib/utils";

interface StatusBadgeProps {
  status: 'confirmed' | 'pending' | 'declined';
}

export const StatusBadge = ({ status }: StatusBadgeProps) => (
  <div className={cn(
    "px-3 py-1 rounded-full border text-xs font-bold uppercase tracking-wider flex items-center gap-2",
    status === 'confirmed' ? "bg-success/10 text-success border-success/30 shadow-neon-green" : status === 'pending' ? "bg-pending/10 text-pending border-pending/30" : "bg-alert/10 text-alert border-alert/30 shadow-neon-red"
  )}>
    <span className={cn("w-1.5 h-1.5 rounded-full animate-pulse", status === 'confirmed' ? "bg-success" : status === 'pending' ? "bg-pending" : "bg-alert")} />
    {status}
  </div>
);
