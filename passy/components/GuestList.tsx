import React from 'react';
import { GlassCard } from './GlassCard';
import { StatusBadge } from './StatusBadge';
import { User, Mail, Utensils } from 'lucide-react';

interface Guest {
  id: string;
  name: string;
  email: string;
  status: 'confirmed' | 'pending' | 'declined';
  dietary_requirements?: string;
}

interface GuestListProps {
  guests: Guest[];
}

export const GuestList: React.FC<GuestListProps> = ({ guests }) => {
  return (
    <div className="space-y-4">
      <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
        <User size={24} />
        Guest List
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {guests.map((guest) => (
          <GlassCard key={guest.id} className="p-4 flex flex-col justify-between hover:bg-white/5 transition-all">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-indigo-600 flex items-center justify-center text-white font-bold">
                  {guest.name.charAt(0)}
                </div>
                <div>
                  <h4 className="text-white font-medium">{guest.name}</h4>
                  <p className="text-xs text-white/40 flex items-center gap-1">
                    <Mail size={12} /> {guest.email}
                  </p>
                </div>
              </div>
              <StatusBadge status={guest.status} />
            </div>
            {guest.dietary_requirements && (
              <div className="mt-2 text-xs text-white/60 bg-white/5 p-2 rounded flex items-start gap-2">
                <Utensils size={14} className="mt-0.5 text-purple-300" />
                <span>{guest.dietary_requirements}</span>
              </div>
            )}
          </GlassCard>
        ))}
      </div>
    </div>
  );
};
