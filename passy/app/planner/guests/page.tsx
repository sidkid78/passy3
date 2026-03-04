"use client";

import { GuestList } from "@/components/GuestList";

export default function GuestsPage() {
    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div>
                <h1 className="text-3xl font-bold text-white mb-2">Guest Management</h1>
                <p className="text-white/60">Keep track of RSVPs, dietary restrictions, and thank you notes.</p>
            </div>

            <div className="w-full">
                {/* @ts-expect-error missing mock data hooks */}
                <GuestList guests={[]} />
            </div>
        </div>
    );
}
