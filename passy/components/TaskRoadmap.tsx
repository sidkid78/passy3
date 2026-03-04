import React from 'react';
import { GlassCard } from './GlassCard';
import { CheckCircle2, Circle } from 'lucide-react';

interface Task {
  id: string;
  title: string;
  completed: boolean;
  bucket: '3 months' | '1 month' | 'week of' | 'day of';
}

interface TaskRoadmapProps {
  tasks: Task[];
  onTaskToggle: (id: string) => void;
}

export const TaskRoadmap: React.FC<TaskRoadmapProps> = ({ tasks, onTaskToggle }) => {
  const buckets: Task['bucket'][] = ['3 months', '1 month', 'week of', 'day of'];

  return (
    <div className="space-y-8">
      <h3 className="text-2xl font-bold text-white flex items-center gap-2">
        <CheckCircle2 size={32} />
        Task Roadmap
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {buckets.map((bucket) => (
          <div key={bucket} className="space-y-4">
            <h4 className="text-sm font-semibold uppercase tracking-widest text-purple-300 mb-2">
              {bucket}
            </h4>
            <div className="space-y-2">
              {tasks
                .filter((task) => task.bucket === bucket)
                .map((task) => (
                  <GlassCard 
                    key={task.id} 
                    className={`p-3 cursor-pointer flex items-center justify-between transition-all ${task.completed ? 'opacity-50' : 'hover:bg-white/10'}`}
                    onClick={() => onTaskToggle(task.id)}
                  >
                    <span className={`text-sm text-white ${task.completed ? 'line-through' : ''}`}>
                      {task.title}
                    </span>
                    {task.completed ? (
                      <CheckCircle2 size={18} className="text-green-400" />
                    ) : (
                      <Circle size={18} className="text-white/40" />
                    )}
                  </GlassCard>
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
