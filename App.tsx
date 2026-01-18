import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Login } from './components/Login';
import { CreateAccount } from './components/CreateAccount';
import { Dashboard } from './components/Dashboard';
import { Projects } from './components/Projects';
import { Collaboration } from './components/Collaboration';
import { LearningHub } from './components/LearningHub';
import { Presentations } from './components/Presentations';
import { Achievements } from './components/Achievements';
import { Timeline } from './components/Timeline';
import { Team } from './components/Team';
import { Performance } from './components/Performance';
import { FocusMode } from './components/FocusMode';
import { Whiteboard } from './components/Whiteboard';
import { Page, Project, Task, TeamMember, Mood, SkillProfile, Achievement, ChatMessage } from './types';

import { 
    PROJECTS_DATA, TASKS_DATA, TEAM_MEMBERS_DATA, MOOD_DATA, 
    SKILL_PROFILES_DATA, ACHIEVEMENTS_DATA, CHAT_MESSAGES_DATA
} from './constants';

type AuthPage = 'login' | 'createAccount';

const App: React.FC = () => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [currentPage, setCurrentPage] = useState<Page>(Page.Dashboard);
    const [authPage, setAuthPage] = useState<AuthPage>('login');

    // Mock Data State
    const [projects, setProjects] = useState<Project[]>(PROJECTS_DATA);
    const [tasks, setTasks] = useState<Task[]>(TASKS_DATA);
    const [teamMembers, setTeamMembers] = useState<TeamMember[]>(TEAM_MEMBERS_DATA);
    const [moods] = useState<Mood[]>(MOOD_DATA);
    const [skillProfiles] = useState<Record<string, SkillProfile>>(SKILL_PROFILES_DATA);
    const [achievements] = useState<Achievement[]>(ACHIEVEMENTS_DATA);
    const [chatMessages, setChatMessages] = useState<ChatMessage[]>(CHAT_MESSAGES_DATA);
    const [selectedProjectId, setSelectedProjectId] = useState<number | null>(projects.length > 0 ? projects[0].id : null);

    const handleLogin = () => {
        setIsAuthenticated(true);
        setCurrentPage(Page.Dashboard);
    };

    const handleLogout = () => {
        setIsAuthenticated(false);
        setAuthPage('login');
    };

    const handleCreateProject = (newProject: Omit<Project, 'id' | 'score' | 'isArchived'>) => {
        setProjects(prevProjects => {
            const newId = prevProjects.length > 0 ? Math.max(...prevProjects.map(p => p.id)) + 1 : 1;
            const projectWithId: Project = { ...newProject, id: newId, score: 0, isArchived: false };
            return [...prevProjects, projectWithId];
        });
    };

    const handleArchiveProject = (id: number) => {
        setProjects(prev => prev.map(p => p.id === id ? { ...p, isArchived: true } : p));
        if (selectedProjectId === id) {
            setSelectedProjectId(null);
        }
    };

    const handleUnarchiveProject = (id: number) => {
        setProjects(prev => prev.map(p => p.id === id ? { ...p, isArchived: false } : p));
    };
    
    // Filtered lists for most components (hide archived)
    const activeProjects = projects.filter(p => !p.isArchived);
    const selectedProject = projects.find(p => p.id === selectedProjectId) || null;
    
    const renderPage = () => {
        switch (currentPage) {
            case Page.Dashboard:
                return <Dashboard 
                    projects={activeProjects} 
                    tasks={tasks} 
                    teamMembers={teamMembers} 
                    onNavigate={setCurrentPage}
                />;
            case Page.Projects:
                return <Projects 
                    projects={projects}
                    tasks={tasks}
                    setTasks={setTasks}
                    teamMembers={teamMembers}
                    chatMessages={chatMessages}
                    setChatMessages={setChatMessages}
                    selectedProjectId={selectedProjectId}
                    setSelectedProjectId={setSelectedProjectId}
                    onNavigate={setCurrentPage}
                    onCreateProject={handleCreateProject}
                    onArchiveProject={handleArchiveProject}
                    onUnarchiveProject={handleUnarchiveProject}
                />;
            case Page.Collaboration:
                return <Collaboration 
                    moods={moods} 
                    skillProfiles={skillProfiles}
                    projects={activeProjects}
                    tasks={tasks}
                    teamMembers={teamMembers}
                    selectedProjectId={selectedProjectId}
                />;
            case Page.Team:
                return <Team
                    teamMembers={teamMembers}
                    setTeamMembers={setTeamMembers}
                />;
            case Page.Timeline:
                 return <Timeline projects={activeProjects} />;
            case Page.LearningHub:
                return <LearningHub projects={activeProjects} />;
            case Page.Presentations:
                return <Presentations projects={activeProjects} selectedProject={selectedProject}/>;
            case Page.Achievements:
                return <Achievements achievements={achievements} projects={activeProjects} />;
            case Page.Performance:
                return <Performance tasks={tasks} teamMembers={teamMembers} />;
            case Page.FocusMode:
                return <FocusMode teamMembers={teamMembers} />;
            case Page.Whiteboard:
                return <Whiteboard teamMembers={teamMembers} />;
            default:
                return <Dashboard projects={activeProjects} tasks={tasks} teamMembers={teamMembers} onNavigate={setCurrentPage} />;
        }
    };

    if (!isAuthenticated) {
        return (
            <div className="h-screen w-full overflow-hidden">
                {authPage === 'login' ? (
                    <Login onLogin={handleLogin} onNavigateToCreateAccount={() => setAuthPage('createAccount')} />
                ) : (
                    <CreateAccount onNavigateToLogin={() => setAuthPage('login')} />
                )}
            </div>
        );
    }

    return (
        <div className="flex h-screen bg-gray-950 text-gray-100 overflow-hidden">
            <Sidebar currentPage={currentPage} onNavigate={setCurrentPage} onLogout={handleLogout} />
            <main className="flex-1 h-screen overflow-y-auto overflow-x-hidden relative">
                <div className="max-w-[1600px] mx-auto p-6 sm:p-10 pb-20">
                    {renderPage()}
                </div>
            </main>
        </div>
    );
};

export default App;