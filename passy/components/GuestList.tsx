import React, { useState } from 'react';
import { GlassCard } from './GlassCard';
import { StatusBadge } from './StatusBadge';
import { User, Mail, Utensils, Heart } from 'lucide-react';
import { PassyButton } from './PassyButton';
import { GratitudeModal } from './GratitudeModal';

export interface Guest {
  id: string;
  first_name: string;
  last_name: string | null;
  email: string | null;
  rsvp_status: 'confirmed' | 'pending' | 'declined' | null;
  dietary_requirements: string[] | null;
}

interface GuestListProps {
  guests: Guest[];
}

export const GuestList: React.FC<GuestListProps> = ({ guests }) => {
  const [selectedGuest, setSelectedGuest] = useState<Guest | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openGratitudeModal = (guest: Guest) => {
    setSelectedGuest(guest);
    setIsModalOpen(true);
  };

  return (
    <div className="space-y-4">
      <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
        <User size={24} />
        Guest List
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {guests.map((guest) => (
          <GlassCard key={guest.id} className="p-4 flex flex-col justify-between hover:bg-white/5 transition-all">
            <div>
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-indigo-600 flex items-center justify-center text-white font-bold">
                    {guest.first_name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="text-white font-medium">
                      {guest.first_name} {guest.last_name}
                    </h4>
                    <p className="text-xs text-white/40 flex items-center gap-1">
                      <Mail size={12} /> {guest.email || 'No email provided'}
                    </p>
                  </div>
                </div>
                <StatusBadge status={guest.rsvp_status || 'pending'} />
              </div>

              {guest.dietary_requirements && guest.dietary_requirements.length > 0 && (
                <div className="mt-2 text-xs text-white/60 bg-white/5 p-2 rounded flex items-start gap-2">
                  <Utensils size={14} className="mt-0.5 text-purple-300" />
                  <span>{guest.dietary_requirements.join(', ')}</span>
                </div>
              )}
            </div>

            <div className="mt-6 pt-4 border-t border-white/5">
              <PassyButton 
                variant="secondary" 
                className="w-full py-2 text-xs"
                onClick={() => openGratitudeModal(guest)}
              >
                <Heart size={14} className="text-passy-accent-rose" />
                Gratitude Note
              </PassyButton>
            </div>
          </GlassCard>
        ))}
      </div>

      <GratitudeModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        guestName={selectedGuest ? `${selectedGuest.first_name} ${selectedGuest.last_name || ''}`.trim() : ""}
      />
    </div>
  );
};
