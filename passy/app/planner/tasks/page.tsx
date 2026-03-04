"use client";

import { useState } from "react";
import { TaskRoadmap } from "@/components/TaskRoadmap";

const INITIAL_TASKS = [
    { id: '1', title: 'Book Venue', completed: true, bucket: '3 months' as const },
    { id: '2', title: 'Send Invitations', completed: false, bucket: '1 month' as const },
    { id: '3', title: 'Finalize Catering', completed: false, bucket: '1 month' as const },
    { id: '4', title: 'Confirm RSVP Count', completed: false, bucket: 'week of' as const },
    { id: '5', title: 'Pick up cake', completed: false, bucket: 'day of' as const },
];

export default function TasksPage() {
    const [tasks, setTasks] = useState(INITIAL_TASKS);

    const handleTaskToggle = (id: string) => {
        setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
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
