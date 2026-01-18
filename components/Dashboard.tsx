import React from 'react';
import { Page, Project, Task, TeamMember } from '../types';

interface DashboardProps {
    projects: Project[];
    tasks: Task[];
    teamMembers: TeamMember[];
    onNavigate: (page: Page) => void;
}

const StatCard: React.FC<{ title: string; value: string | number; caption: string; icon?: string }> = ({ title, value, caption }) => (
    <div className="bg-gray-900/50 p-6 rounded-2xl border border-gray-800 hover:border-gray-700 transition-all duration-300 shadow-sm">
        <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider">{title}</h3>
        <p className="text-4xl font-black text-white mt-2">{value}</p>
        <p className="text-xs text-gray-400 mt-2 font-medium">{caption}</p>
    </div>
);

const QuickActionButton: React.FC<{ children: React.ReactNode; onClick: () => void; color?: string }> = ({ children, onClick, color = "bg-blue-600 hover:bg-blue-700" }) => (
    <button onClick={onClick} className={`${color} text-white font-bold py-3.5 px-4 rounded-xl w-full text-center transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-lg`}>
        {children}
    </button>
);

export const Dashboard: React.FC<DashboardProps> = ({ projects, tasks, teamMembers, onNavigate }) => {
    const completedTasks = tasks.filter(t => t.status === 'Done').length;
    const recentTasks = [...tasks].sort((a, b) => new Date(b.due).getTime() - new Date(a.due).getTime()).slice(0, 6);

    return (
        <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <header>
                <h1 className="text-5xl font-black text-white tracking-tight">Dashboard</h1>
                <p className="text-gray-400 mt-2 text-lg">Focus on your progress and collaborate seamlessly.</p>
            </header>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard title="Active Projects" value={projects.length} caption="Current ongoing initiatives" />
                <StatCard title="Completed Tasks" value={completedTasks} caption={`${completedTasks} of ${tasks.length} tasks finished`} />
                <StatCard title="Team Velocity" value={teamMembers.length} caption="Active contributors this week" />
                <StatCard title="Upcoming Deadlines" value={tasks.filter(t => t.status !== 'Done').length} caption="Tasks requiring attention" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-4 space-y-6">
                    <div className="bg-gray-900/50 p-8 rounded-2xl border border-gray-800">
                        <h2 className="text-2xl font-black mb-6">Quick Launch</h2>
                        <div className="space-y-4">
                            <QuickActionButton onClick={() => onNavigate(Page.Projects)}>New Project</QuickActionButton>
                            <QuickActionButton onClick={() => onNavigate(Page.Projects)} color="bg-gray-800 hover:bg-gray-700">Browse Projects</QuickActionButton>
                            <QuickActionButton onClick={() => onNavigate(Page.Collaboration)} color="bg-gray-800 hover:bg-gray-700 text-blue-400">Collaboration Hub</QuickActionButton>
                            <QuickActionButton onClick={() => onNavigate(Page.LearningHub)} color="bg-gray-800 hover:bg-gray-700">Learning Center</QuickActionButton>
                        </div>
                    </div>
                </div>
                
                <div className="lg:col-span-8">
                    <div className="bg-gray-900/50 p-8 rounded-2xl border border-gray-800 h-full">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-2xl font-black">Recent Activity</h2>
                            <button onClick={() => onNavigate(Page.Projects)} className="text-blue-400 text-sm font-bold hover:underline">View All Tasks</button>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="border-b border-gray-800">
                                        <th className="pb-4 text-xs font-bold text-gray-500 uppercase tracking-widest">Task Name</th>
                                        <th className="pb-4 text-xs font-bold text-gray-500 uppercase tracking-widest">Assigned</th>
                                        <th className="pb-4 text-xs font-bold text-gray-500 uppercase tracking-widest">Status</th>
                                        <th className="pb-4 text-xs font-bold text-gray-500 uppercase tracking-widest text-right">Deadline</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-800/50">
                                    {recentTasks.map(task => (
                                        <tr key={task.id} className="hover:bg-gray-800/30 transition-colors">
                                            <td className="py-4 font-semibold text-gray-200">{task.title}</td>
                                            <td className="py-4 text-gray-400">{task.assignee}</td>
                                            <td className="py-4">
                                                <span className={`px-3 py-1 text-[10px] font-black uppercase tracking-tighter rounded-full ${
                                                    task.status === 'Done' ? 'bg-green-500/10 text-green-500' :
                                                    task.status === 'In progress' ? 'bg-yellow-500/10 text-yellow-500' :
                                                    'bg-gray-700 text-gray-400'
                                                }`}>
                                                    {task.status}
                                                </span>
                                            </td>
                                            <td className="py-4 text-gray-500 text-right text-sm">{task.due}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};