"use client";

import { useState, useEffect } from "react";
import { TaskRoadmap, type Task } from "../../../components/TaskRoadmap";
import { useEvent } from "../../../contexts/EventContext";
import { createClient } from "../../../lib/supabase/client";

export default function TasksPage() {
    const { event } = useEvent();
    const supabase = createClient();
    const [tasks, setTasks] = useState<Task[]>([]);

    useEffect(() => {
        if (!event.id) return;
        const fetchData = async () => {
            const { data } = await supabase
                .from('tasks')
                .select('*')
                .eq('event_id', event.id);
            if (data) setTasks(data as Task[]);
        };
        fetchData();
    }, [event.id, supabase]);

    const handleTaskToggle = async (id: string) => {
        const task = tasks.find(t => t.id === id);
        if (!task) return;
        const newStatus = task.status === 'completed' ? 'todo' : 'completed';
        
        setTasks(tasks.map(t => t.id === id ? { ...t, status: newStatus } : t));
        await supabase.from('tasks').update({ status: newStatus }).eq('id', id);
    };

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div>
                <h1 className="text-3xl font-bold text-white mb-2">Task Management</h1>
                <p className="text-white/60">Manage your milestones. Let the AI plan your timeline.</p>
            </div>

            <div className="mt-8">
                <TaskRoadmap tasks={tasks} onTaskToggle={handleTaskToggle} />
            </div>
        </div>
    );
}
