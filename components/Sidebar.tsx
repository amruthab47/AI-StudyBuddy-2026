import React from 'react';
import { Page } from '../types';
import { 
    HomeIcon, GroupIcon, FileTextIcon, TimelineIcon, 
    BrainCircuitIcon, PresentationIcon, AwardIcon, LogOutIcon, Logo, UserIcon, TrendingUpIcon, TimerIcon, PencilIcon
} from '../constants';

interface SidebarProps {
    currentPage: Page;
    onNavigate: (page: Page) => void;
    onLogout: () => void;
}

const NavItem: React.FC<{
    icon: React.ElementType;
    label: string;
    page: Page;
    currentPage: Page;
    onNavigate: (page: Page) => void;
}> = ({ icon: Icon, label, page, currentPage, onNavigate }) => {
    const isActive = currentPage === page;
    return (
        <button
            onClick={() => onNavigate(page)}
            className={`flex items-center w-full px-4 py-3.5 text-sm font-bold rounded-2xl transition-all duration-300 relative group ${
                isActive
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/40'
                    : 'text-gray-500 hover:bg-gray-800 hover:text-gray-200'
            }`}
        >
            <Icon className={`w-5 h-5 mr-3 transition-transform duration-300 ${isActive ? 'scale-110' : 'group-hover:scale-110'}`} />
            <span>{label}</span>
            {isActive && <div className="absolute left-[-8px] top-1/2 -translate-y-1/2 w-1.5 h-6 bg-blue-600 rounded-full"></div>}
        </button>
    );
};

export const Sidebar: React.FC<SidebarProps> = ({ currentPage, onNavigate, onLogout }) => {
    const navItems = [
        { icon: HomeIcon, label: 'Overview', page: Page.Dashboard },
        { icon: GroupIcon, label: 'Projects', page: Page.Projects },
        { icon: FileTextIcon, label: 'Collaboration', page: Page.Collaboration },
        { icon: UserIcon, label: 'Team', page: Page.Team },
        { icon: TimelineIcon, label: 'Timeline', page: Page.Timeline },
        { icon: BrainCircuitIcon, label: 'Learning Hub', page: Page.LearningHub },
        { icon: PresentationIcon, label: 'Presentations', page: Page.Presentations },
        { icon: AwardIcon, label: 'Achievements', page: Page.Achievements },
        { icon: TrendingUpIcon, label: 'Performance', page: Page.Performance },
        { icon: TimerIcon, label: 'Focus Mode', page: Page.FocusMode },
        { icon: PencilIcon, label: 'Whiteboard', page: Page.Whiteboard },
    ];

    return (
        <aside className="w-72 flex-shrink-0 bg-gray-950 border-r border-gray-900 p-6 flex flex-col justify-between overflow-y-auto custom-scrollbar h-screen">
            <div className="space-y-10">
                <div className="flex items-center px-2 py-4 cursor-pointer" onClick={() => onNavigate(Page.Dashboard)}>
                    <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center mr-3 shadow-lg shadow-blue-900/40">
                        <Logo className="h-7 w-7 text-white" />
                    </div>
                    <div>
                        <h1 className="text-xl font-black text-white leading-none">Buddy AI</h1>
                        <span className="text-[10px] font-black text-blue-500 uppercase tracking-widest">Workspace</span>
                    </div>
                </div>
                <nav className="space-y-1">
                    {navItems.map((item) => (
                        <NavItem key={item.page} {...item} currentPage={currentPage} onNavigate={onNavigate} />
                    ))}
                </nav>
            </div>
            <div className="pt-8 border-t border-gray-900">
                <button
                    onClick={onLogout}
                    className="flex items-center w-full px-4 py-4 text-xs font-black uppercase tracking-widest rounded-2xl text-gray-500 hover:bg-red-500/10 hover:text-red-500 transition-all duration-300"
                >
                    <LogOutIcon className="w-4 h-4 mr-3" />
                    <span>Exit Platform</span>
                </button>
            </div>
        </aside>
    );
};