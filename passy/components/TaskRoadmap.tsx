import React from 'react';
import { GlassCard } from './GlassCard';
import { CheckCircle2, Circle } from 'lucide-react';

export interface Task {
  id: string;
  title: string;
  status: 'todo' | 'in_progress' | 'completed';
  timeline_bucket: '3_months_before' | '1_month_before' | 'week_of' | 'day_of';
}

interface TaskRoadmapProps {
  tasks: Task[];
  onTaskToggle: (id: string) => void;
}

export const TaskRoadmap: React.FC<TaskRoadmapProps> = ({ tasks, onTaskToggle }) => {
  const buckets: Task['timeline_bucket'][] = ['3_months_before', '1_month_before', 'week_of', 'day_of'];
  const bucketLabels: Record<string, string> = {
    '3_months_before': '3 months',
    '1_month_before': '1 month',
    'week_of': 'week of',
    'day_of': 'day of'
  };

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
              {bucketLabels[bucket]}
            </h4>
            <div className="space-y-2">
              {tasks
                .filter((task) => task.timeline_bucket === bucket)
                .map((task) => (
                  <GlassCard 
                    key={task.id} 
                    className={`p-3 cursor-pointer flex items-center justify-between transition-all ${task.status === 'completed' ? 'opacity-50' : 'hover:bg-white/10'}`}
                    onClick={() => onTaskToggle(task.id)}
                  >
                    <span className={`text-sm text-white ${task.status === 'completed' ? 'line-through' : ''}`}>
                      {task.title}
                    </span>
                    {task.status === 'completed' ? (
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
