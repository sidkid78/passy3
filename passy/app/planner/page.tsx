"use client";

import { GlassCard } from "../../components/GlassCard";
import { TaskRoadmap } from "../../components/TaskRoadmap";
import { CheckCircle2, Users, Wallet } from "lucide-react";
import { useState, useEffect } from "react";
import { useEvent } from "../../contexts/EventContext";
import { createClient } from "../../lib/supabase/client";
import type { Task } from "../../components/TaskRoadmap";

export default function PlannerOverview() {
    const { event, userName } = useEvent();
    const supabase = createClient();
    const [tasks, setTasks] = useState<Task[]>([]);
    const [rsvpCount, setRsvpCount] = useState({ confirmed: 0, total: 0 });

    useEffect(() => {
        if (!event.id) return;
        const fetchData = async () => {
            const { data: taskData } = await supabase
                .from('tasks')
                .select('*')
                .eq('event_id', event.id);
            if (taskData) setTasks(taskData as Task[]);

            const { data: guestData } = await supabase
                .from('guests')
                .select('rsvp_status')
                .eq('event_id', event.id);
            if (guestData) {
                setRsvpCount({
                    confirmed: guestData.filter(g => g.rsvp_status === 'confirmed').length,
                    total: guestData.length
                });
            }
        };
        fetchData();
    }, [event.id, supabase]);

    const handleTaskToggle = async (id: string) => {
        const task = tasks.find(t => t.id === id);
        if (!task) return;
        const newStatus = task.status === 'completed' ? 'todo' : 'completed';
        
        // Optimistic update
        setTasks(tasks.map(t => t.id === id ? { ...t, status: newStatus } : t));
        
        // DB update
        await supabase.from('tasks').update({ status: newStatus }).eq('id', id);
    };

    const completedCount = tasks.filter(t => t.status === 'completed').length;
    const totalCount = tasks.length;
    const progress = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

    // Calculate days until event purely from date strings (no Date.now in render)
    const daysUntil: number | null = event.event_date
        ? Math.ceil((new Date(event.event_date).getTime() - new Date().setHours(0,0,0,0)) / (1000 * 60 * 60 * 24))
        : null;

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2">
                        Welcome back, {userName}!
                    </h1>
                    <p className="text-white/60">
                        {event.name}
                        {daysUntil !== null && daysUntil > 0
                            ? ` is in ${daysUntil} day${daysUntil === 1 ? '' : 's'}. You're doing great!`
                            : daysUntil === 0
                            ? ' is today! 🎉'
                            : '.'}
                    </p>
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
                        <p className="text-2xl font-bold text-white">{rsvpCount.confirmed} / {rsvpCount.total}</p>
                    </div>
                </GlassCard>

                <GlassCard className="p-6 hoverable flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-green-400/20 flex items-center justify-center">
                        <Wallet className="w-6 h-6 text-green-400" />
                    </div>
                    <div>
                        <p className="text-sm text-white/60 font-medium tracking-wide">BUDGET</p>
                        <p className="text-2xl font-bold text-white">
                            {event.budget_total > 0 ? `$${event.budget_total.toLocaleString()}` : 'Not set'}
                        </p>
                    </div>
                </GlassCard>
            </div>

            <div className="mt-12">
                <TaskRoadmap tasks={tasks} onTaskToggle={handleTaskToggle} />
            </div>
        </div>
    );
}
