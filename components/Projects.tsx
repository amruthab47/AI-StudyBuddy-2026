import React, { useState, useEffect } from 'react';
import { Page, Project, Task, ChatMessage, TeamMember } from '../types';
import { getChatResponse } from '../services/geminiService';
import { Modal } from './Modal';
import { GroupIcon } from '../constants';

interface ProjectsProps {
    projects: Project[];
    tasks: Task[];
    setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
    teamMembers: TeamMember[];
    chatMessages: ChatMessage[];
    setChatMessages: React.Dispatch<React.SetStateAction<ChatMessage[]>>;
    selectedProjectId: number | null;
    setSelectedProjectId: (id: number | null) => void;
    onNavigate: (page: Page) => void;
    onCreateProject: (project: Omit<Project, 'id' | 'score' | 'isArchived'>) => void;
    onArchiveProject: (id: number) => void;
    onUnarchiveProject: (id: number) => void;
}

const ProjectList: React.FC<{
    projects: Project[];
    selectedProjectId: number | null;
    onSelectProject: (id: number) => void;
    showArchived: boolean;
    setShowArchived: (show: boolean) => void;
}> = ({ projects, selectedProjectId, onSelectProject, showArchived, setShowArchived }) => {
    const filteredProjects = projects.filter(p => p.isArchived === showArchived);

    return (
        <div className="bg-gray-900/50 p-6 rounded-2xl border border-gray-800 sticky top-0 max-h-[calc(100vh-160px)] flex flex-col">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-black">{showArchived ? 'Archived' : 'Active'}</h2>
                <button 
                    onClick={() => setShowArchived(!showArchived)}
                    className="text-[10px] font-black uppercase tracking-widest text-blue-500 hover:text-blue-400 transition-colors border border-blue-500/30 px-2 py-1 rounded"
                >
                    Toggle
                </button>
            </div>
            <div className="space-y-3 overflow-y-auto pr-2 custom-scrollbar">
                {filteredProjects.length > 0 ? (
                    filteredProjects.map(project => (
                        <div 
                            key={project.id}
                            onClick={() => onSelectProject(project.id)}
                            className={`p-4 rounded-xl cursor-pointer transition-all border-2 ${
                                selectedProjectId === project.id 
                                    ? 'bg-blue-600/10 border-blue-600 shadow-lg shadow-blue-900/10' 
                                    : 'bg-gray-800/40 border-transparent hover:border-gray-700 hover:bg-gray-800'
                            }`}
                        >
                            <h3 className={`font-bold truncate ${selectedProjectId === project.id ? 'text-blue-400' : 'text-gray-200'}`}>
                                {project.name}
                            </h3>
                            <p className="text-xs text-gray-500 truncate mt-1">{project.description}</p>
                        </div>
                    ))
                ) : (
                    <div className="text-center py-10">
                        <p className="text-gray-600 text-sm italic">Nothing here yet.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

const TaskBoard: React.FC<{ 
    tasks: Task[];
    teamMembers: TeamMember[];
    setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
    onOpenCreateModal: () => void;
    isProjectArchived: boolean;
}> = ({ tasks, teamMembers, setTasks, onOpenCreateModal, isProjectArchived }) => {
    const [editingTaskId, setEditingTaskId] = useState<number | null>(null);
    const [editedTaskData, setEditedTaskData] = useState<Partial<Task>>({});

    const handleEdit = (task: Task) => {
        if (isProjectArchived) return;
        setEditingTaskId(task.id);
        setEditedTaskData(task);
    };

    const handleCancel = () => {
        setEditingTaskId(null);
        setEditedTaskData({});
    };

    const handleSave = () => {
        if (!editedTaskData.id) return;
        setTasks(prevTasks => prevTasks.map(t => t.id === editedTaskData.id ? editedTaskData as Task : t));
        setEditingTaskId(null);
        setEditedTaskData({});
    };

    return (
    <div className="bg-gray-900/50 p-8 rounded-2xl border border-gray-800">
        <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-black">Project Tasks</h2>
            {!isProjectArchived && (
                <button 
                    onClick={onOpenCreateModal}
                    className="bg-green-600 hover:bg-green-700 text-white font-black py-2.5 px-6 rounded-xl text-xs uppercase tracking-widest transition-all shadow-lg"
                >
                    Add Task
                </button>
            )}
        </div>
        {tasks.length > 0 ? (
            <div className="overflow-x-auto">
                <table className="w-full text-left">
                     <thead>
                        <tr className="border-b border-gray-800">
                            <th className="pb-4 text-[10px] font-black text-gray-500 uppercase tracking-widest">Task</th>
                            <th className="pb-4 text-[10px] font-black text-gray-500 uppercase tracking-widest">Assignee</th>
                            <th className="pb-4 text-[10px] font-black text-gray-500 uppercase tracking-widest">Status</th>
                            <th className="pb-4 text-[10px] font-black text-gray-500 uppercase tracking-widest">Due</th>
                            <th className="pb-4 text-[10px] font-black text-gray-500 uppercase tracking-widest text-right">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-800/50">
                        {tasks.map(task => (
                             <tr key={task.id} className="hover:bg-gray-800/30 transition-colors group">
                                <td className="py-5 pr-4">
                                    {editingTaskId === task.id ? (
                                        <input name="title" value={editedTaskData.title || ''} onChange={(e) => setEditedTaskData({...editedTaskData, title: e.target.value})} className="bg-gray-800 border border-gray-700 rounded px-2 py-1 w-full text-sm outline-none focus:border-blue-500" />
                                    ) : (
                                        <span className="font-semibold text-gray-200">{task.title}</span>
                                    )}
                                </td>
                                <td className="py-5 pr-4 text-sm text-gray-400">
                                    {editingTaskId === task.id ? (
                                        <select name="assignee" value={editedTaskData.assignee || ''} onChange={(e) => setEditedTaskData({...editedTaskData, assignee: e.target.value})} className="bg-gray-800 border border-gray-700 rounded px-2 py-1 w-full text-sm outline-none focus:border-blue-500">
                                            {teamMembers.map(member => <option key={member.id} value={member.name}>{member.name}</option>)}
                                        </select>
                                    ) : (
                                        task.assignee
                                    )}
                                </td>
                                <td className="py-5 pr-4">
                                    {editingTaskId === task.id ? (
                                        <select name="status" value={editedTaskData.status || ''} onChange={(e) => setEditedTaskData({...editedTaskData, status: e.target.value as any})} className="bg-gray-800 border border-gray-700 rounded px-2 py-1 w-full text-sm outline-none focus:border-blue-500">
                                            <option value="Todo">Todo</option>
                                            <option value="In progress">In progress</option>
                                            <option value="Done">Done</option>
                                        </select>
                                    ) : (
                                        <span className={`px-3 py-1 text-[10px] font-black uppercase tracking-tighter rounded-full ${
                                            task.status === 'Done' ? 'bg-green-500/10 text-green-500' :
                                            task.status === 'In progress' ? 'bg-yellow-500/10 text-yellow-500' :
                                            'bg-gray-700 text-gray-400'
                                        }`}>
                                            {task.status}
                                        </span>
                                    )}
                                </td>
                                <td className="py-5 pr-4 text-xs text-gray-500 font-medium whitespace-nowrap">{task.due}</td>
                                <td className="py-5 text-right">
                                    {!isProjectArchived && (
                                        editingTaskId === task.id ? (
                                            <div className="flex gap-2 justify-end">
                                                <button onClick={handleSave} className="text-[10px] font-black uppercase bg-green-600 hover:bg-green-700 text-white px-3 py-1.5 rounded-lg">Save</button>
                                                <button onClick={handleCancel} className="text-[10px] font-black uppercase bg-gray-700 hover:bg-gray-600 text-white px-3 py-1.5 rounded-lg">Exit</button>
                                            </div>
                                        ) : (
                                            <button onClick={() => handleEdit(task)} className="text-[10px] font-black uppercase bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-all">Edit</button>
                                        )
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        ) : (
            <div className="text-center py-10 bg-gray-800/20 rounded-xl border-2 border-dashed border-gray-800">
                <p className="text-gray-500 font-medium">No tasks found. Get started by adding one!</p>
            </div>
        )}
    </div>
)};

const AIChat: React.FC<{ 
    messages: ChatMessage[]; 
    onSendMessage: (message: string) => void;
    isLoading: boolean;
    isProjectArchived: boolean;
}> = ({ messages, onSendMessage, isLoading, isProjectArchived }) => {
    const [input, setInput] = useState('');

    const handleSend = () => {
        if (input.trim() && !isProjectArchived) {
            onSendMessage(input.trim());
            setInput('');
        }
    };

    return (
        <div className="bg-gray-900/50 rounded-2xl flex flex-col h-[500px] border border-gray-800 overflow-hidden shadow-2xl">
            <div className="p-5 border-b border-gray-800 flex justify-between items-center bg-gray-900/30">
                <div className="flex items-center gap-3">
                    <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse"></div>
                    <h2 className="text-lg font-black tracking-tight">AI Study Buddy</h2>
                </div>
                {isProjectArchived && <span className="text-[10px] font-black uppercase tracking-widest text-gray-500 bg-gray-800 px-2 py-1 rounded">Read Only</span>}
            </div>
            <div className="flex-1 p-6 space-y-6 overflow-y-auto custom-scrollbar bg-gray-950/20">
                {messages.map((msg, index) => (
                    <div key={index} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[85%] p-4 rounded-2xl shadow-sm ${
                            msg.sender === 'user' 
                                ? 'bg-blue-600 text-white rounded-tr-none' 
                                : msg.sender === 'system' 
                                    ? 'bg-gray-800 text-gray-400 text-[10px] uppercase font-black text-center mx-auto tracking-widest py-2 px-6 rounded-full' 
                                    : 'bg-gray-800 text-gray-200 border border-gray-700 rounded-tl-none'
                        }`}>
                            <p className="text-sm leading-relaxed">{msg.text}</p>
                        </div>
                    </div>
                ))}
                {isLoading && (
                    <div className="flex justify-start">
                        <div className="p-4 rounded-2xl bg-gray-800 text-gray-400 rounded-tl-none border border-gray-700 animate-pulse text-sm">AI is drafting a response...</div>
                    </div>
                )}
            </div>
            {!isProjectArchived && (
                <div className="p-4 bg-gray-900/40 border-t border-gray-800 flex gap-4">
                    <input 
                        type="text" 
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                        placeholder="Type a message or ask for help..."
                        className="flex-1 bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all placeholder-gray-600 font-medium"
                    />
                    <button onClick={handleSend} className="bg-blue-600 hover:bg-blue-700 text-white font-black px-6 py-3 rounded-xl transition-all shadow-lg shadow-blue-900/20 active:scale-95">
                        Send
                    </button>
                </div>
            )}
        </div>
    );
};

export const Projects: React.FC<ProjectsProps> = (props) => {
    const { 
        projects, tasks, setTasks, teamMembers, chatMessages, setChatMessages, 
        selectedProjectId, setSelectedProjectId, onCreateProject,
        onArchiveProject, onUnarchiveProject
    } = props;

    const [isCreateModalOpen, setCreateModalOpen] = useState(false);
    const [newProjectName, setNewProjectName] = useState('');
    const [newProjectDesc, setNewProjectDesc] = useState('');
    const [newProjectStart, setNewProjectStart] = useState('');
    const [newProjectEnd, setNewProjectEnd] = useState('');
    const [isChatLoading, setChatLoading] = useState(false);
    const [showArchived, setShowArchived] = useState(false);
    
    const [isCreateTaskModalOpen, setCreateTaskModalOpen] = useState(false);
    const [newTaskData, setNewTaskData] = useState<Omit<Task, 'id'>>({
        projectId: 0, title: '', assignee: '', status: 'Todo', due: '',
    });

    const handleSendMessage = async (message: string) => {
        const userMessage: ChatMessage = { sender: 'user', text: message };
        setChatMessages(prev => [...prev, userMessage]);
        setChatLoading(true);
        const history = chatMessages.map(m => ({
            role: m.sender === 'user' ? 'user' : 'model',
            parts: [{text: m.text}]
        }));
        const aiResponse = await getChatResponse(history, message);
        const aiMessage: ChatMessage = { sender: 'ai', text: aiResponse };
        setChatMessages(prev => [...prev, aiMessage]);
        setChatLoading(false);
    };

    const handleCreateProjectSubmit = () => {
        if(newProjectName && newProjectDesc && newProjectStart && newProjectEnd) {
            onCreateProject({
                name: newProjectName,
                description: newProjectDesc,
                start: newProjectStart,
                end: newProjectEnd,
            });
            setCreateModalOpen(false);
            setNewProjectName('');
            setNewProjectDesc('');
            setNewProjectStart('');
            setNewProjectEnd('');
        }
    };

    const handleOpenCreateTaskModal = () => {
        if (!selectedProjectId) return;
        setNewTaskData({
            projectId: selectedProjectId,
            title: '',
            assignee: teamMembers.length > 0 ? teamMembers[0].name : '',
            status: 'Todo',
            due: new Date().toISOString().split('T')[0],
        });
        setCreateTaskModalOpen(true);
    };

    const selectedProject = projects.find(p => p.id === selectedProjectId);
    const selectedProjectTasks = tasks.filter(t => t.projectId === selectedProjectId);

    return (
        <div className="space-y-10 animate-in fade-in duration-500 pb-20">
            <header className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6">
                <div>
                    <h1 className="text-5xl font-black text-white tracking-tight">Projects</h1>
                    <p className="text-gray-400 mt-2 text-lg">Organize tasks and leverage AI for better outcomes.</p>
                </div>
                <button 
                    onClick={() => setCreateModalOpen(true)} 
                    className="bg-blue-600 hover:bg-blue-700 text-white font-black py-4 px-8 rounded-2xl shadow-xl transition-all transform hover:scale-[1.05] active:scale-[0.95]"
                >
                    Create New Project
                </button>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-3">
                    <ProjectList 
                        projects={projects}
                        selectedProjectId={selectedProjectId}
                        onSelectProject={setSelectedProjectId}
                        showArchived={showArchived}
                        setShowArchived={setShowArchived}
                    />
                </div>
                
                <div className="lg:col-span-9 space-y-10">
                    {selectedProject ? (
                        <div className="space-y-10">
                            <section className="bg-gray-900/50 p-8 rounded-2xl border border-gray-800">
                                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 bg-blue-600/20 rounded-xl flex items-center justify-center text-blue-500">
                                            <GroupIcon className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <h2 className="text-3xl font-black flex items-center gap-3">
                                                {selectedProject.name}
                                                {selectedProject.isArchived && <span className="text-[10px] font-black uppercase tracking-[0.2em] bg-gray-800 text-gray-500 px-3 py-1 rounded-full border border-gray-700">Archived</span>}
                                            </h2>
                                            <p className="text-gray-400 font-medium mt-1">{selectedProject.description}</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-3 self-end md:self-auto">
                                        {selectedProject.isArchived ? (
                                            <button onClick={() => onUnarchiveProject(selectedProject.id)} className="text-[10px] font-black uppercase tracking-widest bg-blue-600/10 text-blue-400 px-4 py-2.5 rounded-xl border border-blue-500/20 hover:bg-blue-600/20 transition-all">Restore</button>
                                        ) : (
                                            <button onClick={() => onArchiveProject(selectedProject.id)} className="text-[10px] font-black uppercase tracking-widest bg-red-600/10 text-red-400 px-4 py-2.5 rounded-xl border border-red-500/20 hover:bg-red-600/20 transition-all">Archive</button>
                                        )}
                                    </div>
                                </div>
                                <div className="flex gap-6 pt-4 border-t border-gray-800">
                                    <div className="text-center">
                                        <p className="text-[10px] font-black text-gray-600 uppercase tracking-widest mb-1">Start</p>
                                        <p className="text-sm font-bold text-gray-400">{selectedProject.start}</p>
                                    </div>
                                    <div className="text-center">
                                        <p className="text-[10px] font-black text-gray-600 uppercase tracking-widest mb-1">Deadline</p>
                                        <p className="text-sm font-bold text-gray-400">{selectedProject.end}</p>
                                    </div>
                                </div>
                            </section>

                            <AIChat messages={chatMessages} onSendMessage={handleSendMessage} isLoading={isChatLoading} isProjectArchived={selectedProject.isArchived} />
                            
                            <TaskBoard 
                                tasks={selectedProjectTasks} 
                                teamMembers={teamMembers} 
                                setTasks={setTasks} 
                                onOpenCreateModal={handleOpenCreateTaskModal} 
                                isProjectArchived={selectedProject.isArchived}
                            />
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center py-40 bg-gray-900/30 rounded-3xl border-2 border-dashed border-gray-800 text-center px-10">
                            <div className="w-24 h-24 bg-gray-800/50 rounded-full flex items-center justify-center mb-8">
                                <GroupIcon className="w-12 h-12 text-gray-600" />
                            </div>
                            <h3 className="text-3xl font-black text-gray-400">No project selected</h3>
                            <p className="text-gray-600 max-w-sm mt-4 text-lg">Pick an active project from the sidebar to view details, chat with AI, and manage team tasks.</p>
                        </div>
                    )}
                </div>
            </div>

            <Modal isOpen={isCreateModalOpen} onClose={() => setCreateModalOpen(false)} title="New Research Project">
                <div className="space-y-6">
                     <div className="space-y-1">
                        <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 ml-1">Title</label>
                        <input type="text" placeholder="e.g. Thesis Research" value={newProjectName} onChange={e => setNewProjectName(e.target.value)} className="w-full bg-gray-800 p-4 rounded-xl text-white border border-gray-700 focus:border-blue-500 focus:outline-none transition-all" />
                     </div>
                     <div className="space-y-1">
                        <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 ml-1">Vision & Goals</label>
                        <textarea placeholder="Describe the project objective..." value={newProjectDesc} onChange={e => setNewProjectDesc(e.target.value)} className="w-full bg-gray-800 p-4 rounded-xl text-white h-32 border border-gray-700 focus:border-blue-500 focus:outline-none transition-all resize-none" />
                     </div>
                     <div className="grid grid-cols-2 gap-6">
                        <div className="space-y-1">
                            <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 ml-1">Kick-off</label>
                            <input type="date" value={newProjectStart} onChange={e => setNewProjectStart(e.target.value)} className="w-full bg-gray-800 p-4 rounded-xl text-white border border-gray-700 focus:border-blue-500 transition-all outline-none" />
                        </div>
                        <div className="space-y-1">
                            <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 ml-1">Due Date</label>
                            <input type="date" value={newProjectEnd} onChange={e => setNewProjectEnd(e.target.value)} className="w-full bg-gray-800 p-4 rounded-xl text-white border border-gray-700 focus:border-blue-500 transition-all outline-none" />
                        </div>
                     </div>
                     <button onClick={handleCreateProjectSubmit} className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-5 rounded-2xl shadow-2xl transition-all text-lg mt-4">Initialize Project</button>
                </div>
            </Modal>
            
            <Modal isOpen={isCreateTaskModalOpen} onClose={() => setCreateTaskModalOpen(false)} title="Assign New Task">
                <div className="space-y-6">
                    <div className="space-y-1">
                        <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 ml-1">What needs to be done?</label>
                        <input type="text" placeholder="Task description..." value={newTaskData.title} onChange={e => setNewTaskData({...newTaskData, title: e.target.value})} className="w-full bg-gray-800 p-4 rounded-xl text-white border border-gray-700 focus:border-blue-500 outline-none" />
                    </div>
                    <div className="grid grid-cols-2 gap-6">
                        <div className="space-y-1">
                            <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 ml-1">Assign to</label>
                            <select value={newTaskData.assignee} onChange={e => setNewTaskData({...newTaskData, assignee: e.target.value})} className="w-full bg-gray-800 p-4 rounded-xl text-white border border-gray-700 focus:border-blue-500 outline-none">
                                {teamMembers.map(member => <option key={member.id} value={member.name}>{member.name}</option>)}
                            </select>
                        </div>
                        <div className="space-y-1">
                            <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 ml-1">Deadline</label>
                            <input type="date" value={newTaskData.due} onChange={e => setNewTaskData({...newTaskData, due: e.target.value})} className="w-full bg-gray-800 p-4 rounded-xl text-white border border-gray-700 focus:border-blue-500 outline-none" />
                        </div>
                    </div>
                    <button onClick={() => {
                        if (newTaskData.title && newTaskData.due) {
                            setTasks(prev => [...prev, { id: Date.now(), ...newTaskData }].sort((a, b) => new Date(a.due).getTime() - new Date(b.due).getTime()));
                            setCreateTaskModalOpen(false);
                        }
                    }} className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-5 rounded-2xl transition-all shadow-xl mt-4">Confirm Task</button>
                </div>
            </Modal>
        </div>
    );
};