"use client";

import { useState } from "react";
import { GlassCard } from "@/components/GlassCard";
import { TaskRoadmap } from "@/components/TaskRoadmap";
import { CheckCircle2, Users, Wallet } from "lucide-react";

const INITIAL_TASKS = [
    { id: '1', title: 'Book Venue', completed: true, bucket: '3 months' as const },
    { id: '2', title: 'Send Invitations', completed: false, bucket: '1 month' as const },
    { id: '3', title: 'Finalize Catering', completed: false, bucket: '1 month' as const },
    { id: '4', title: 'Confirm RSVP Count', completed: false, bucket: 'week of' as const },
    { id: '5', title: 'Pick up cake', completed: false, bucket: 'day of' as const },
];

export default function PlannerOverview() {
    const [tasks, setTasks] = useState(INITIAL_TASKS);

    const handleTaskToggle = (id: string) => {
        setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
    };

    const completedCount = tasks.filter(t => t.completed).length;
    const totalCount = tasks.length;
    const progress = Math.round((completedCount / totalCount) * 100);

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2">Welcome back, Sarah!</h1>
                    <p className="text-white/60">Your baby shower is in 45 days. You&apos;re doing great!</p>
                </div>

                <button className="px-5 py-2.5 rounded-lg border border-white/10 bg-white/5 text-white hover:bg-white/10 transition-colors flex items-center font-medium gap-2">
                    <Users className="w-4 h-4" />
                    Invite Squad
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <GlassCard className="p-6 hoverable flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                        <CheckCircle2 className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                        <p className="text-sm text-white/60 font-medium tracking-wide">TASK PROGRESS</p>
                        <p className="text-2xl font-bold text-white">{progress}%</p>
                    </div>
                </GlassCard>

                <GlassCard className="p-6 hoverable flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-passy-accent-rose/20 flex items-center justify-center">
                        <Users className="w-6 h-6 text-passy-accent-rose" />
                    </div>
                    <div>
                        <p className="text-sm text-white/60 font-medium tracking-wide">RSVPs CONFIRMED</p>
                        <p className="text-2xl font-bold text-white">24 / 40</p>
                    </div>
                </GlassCard>

                <GlassCard className="p-6 hoverable flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-green-400/20 flex items-center justify-center">
                        <Wallet className="w-6 h-6 text-green-400" />
                    </div>
                    <div>
                        <p className="text-sm text-white/60 font-medium tracking-wide">BUDGET HEALTH</p>
                        <p className="text-2xl font-bold text-green-400">Excellent</p>
                    </div>
                </GlassCard>
            </div>

            <div className="mt-12">
                <TaskRoadmap tasks={tasks} onTaskToggle={handleTaskToggle} />
            </div>
        </div>
    );
}
