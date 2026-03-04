"use client";

import { useState, useEffect } from "react";
import { GuestList, type Guest } from "../../../components/GuestList";
import { useEvent } from "../../../contexts/EventContext";
import { createClient } from "../../../lib/supabase/client";

export default function GuestsPage() {
    const { event } = useEvent();
    const supabase = createClient();
    const [guests, setGuests] = useState<Guest[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!event.id) return;
        const fetchGuests = async () => {
            setLoading(true);
            const { data } = await supabase
                .from('guests')
                .select('*')
                .eq('event_id', event.id)
                .order('created_at', { ascending: false });
            
            if (data) setGuests(data as Guest[]);
            setLoading(false);
        };
        fetchGuests();
    }, [event.id, supabase]);
    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div>
                <h1 className="text-3xl font-bold text-white mb-2">Guest Management</h1>
                <p className="text-white/60">Keep track of RSVPs, dietary restrictions, and thank you notes.</p>
            </div>

            <div className="w-full">
                {loading ? (
                    <div className="text-white/60 animate-pulse">Loading guest list...</div>
                ) : guests.length > 0 ? (
                    <GuestList guests={guests} />
                ) : (
                    <div className="text-white/60 text-center py-8">No guests added yet.</div>
                )}
            </div>
        </div>
    );
}
