import React from 'react';
import { Project, Task, TeamMember, Mood, SkillProfile, Achievement, ChatMessage } from './types';

export const PROJECTS_DATA: Project[] = [
    { id: 1, name: "AI Research Initiative", description: "Develop a novel NLP model for sentiment analysis on financial news.", start: "2025-01-05", end: "2025-02-28", score: 72, isArchived: false },
    { id: 2, name: "Robotics Arm Project", description: "Build and program a line-following robot for warehouse automation.", start: "2025-01-15", end: "2025-03-10", score: 85, isArchived: false },
    { id: 3, name: "Project Test", description: "A test project with editable tasks.", start: "2025-03-01", end: "2025-04-01", score: 0, isArchived: false },
    { id: 4, name: "Student Grading Project", description: "A project to develop a system for automated student grading.", start: "2025-04-10", end: "2025-05-15", score: 0, isArchived: false },
];

export const TASKS_DATA: Task[] = [
    // Project 1: AI Research Initiative
    { id: 101, projectId: 1, title: "Literature Review on NLP Models", assignee: "Lakshiya", status: "In progress", due: "2025-01-20" },
    { id: 102, projectId: 1, title: "Setup Development Environment", assignee: "Sravya", status: "Todo", due: "2025-01-22" },
    { id: 103, projectId: 1, title: "Prepare Initial Dataset", assignee: "Amrutha", status: "Todo", due: "2025-01-25" },

    // Project 2: Robotics Arm Project
    { id: 201, projectId: 2, title: "Design Arm Gripper in CAD", assignee: "Lakshiya", status: "Done", due: "2025-01-18" },
    { id: 202, projectId: 2, title: "Write Motor Control Logic", assignee: "Sravya", status: "In progress", due: "2025-02-05" },
    { id: 203, projectId: 2, title: "Assemble the Robotic Arm", assignee: "Amrutha", status: "Todo", due: "2025-02-10" },

    // Project 3: Project Test
    { id: 301, projectId: 3, title: "Create User Stories", assignee: "Lakshiya", status: "Todo", due: "2025-03-05" },
    { id: 302, projectId: 3, title: "Develop API Endpoints", assignee: "Sravya", status: "Todo", due: "2025-03-10" },
    { id: 303, projectId: 3, title: "Design UI Mockups", assignee: "Amrutha", status: "In progress", due: "2025-03-15" },

    // Project 4: Student Grading Project
    { id: 401, projectId: 4, title: "Define Grading Rubric Schema", assignee: "Lakshiya", status: "Todo", due: "2025-04-15" },
    { id: 402, projectId: 4, title: "Develop Submission Parsing Module", assignee: "Sravya", status: "Todo", due: "2025-04-20" },
    { id: 403, projectId: 4, title: "Implement Frontend for Grade Display", assignee: "Amrutha", status: "Todo", due: "2025-04-25" },
    { id: 404, projectId: 4, title: "Review Automated Grading Accuracy", assignee: "Lakshiya", status: "Todo", due: "2025-04-28" },
];

export const TEAM_MEMBERS_DATA: TeamMember[] = [
    { id: "u1", name: "Lakshiya", email: "lakshiya@example.com", course: "Computer Science", major: "AI & Machine Learning" },
    { id: "u2", name: "Sravya", email: "sravya@example.com", course: "Computer Science", major: "Software Engineering" },
    { id: "u3", name: "Amrutha", email: "amrutha@example.com", course: "Mechanical Engineering", major: "Robotics" },
];

export const MOOD_DATA: Mood[] = [
    { member: "Lakshiya", mood: "🙂", energy: 7, note: "Feeling productive after finishing the literature review." },
    { member: "Sravya", mood: "😓", energy: 4, note: "A bit overloaded with the new model architecture." },
    { member: "Amrutha", mood: "😎", energy: 8, note: "Chassis design was a breeze, ready for the next challenge." },
];

export const SKILL_PROFILES_DATA: Record<string, SkillProfile> = {
    "Lakshiya": { strengths: ["Research", "Academic Writing", "Data Analysis"], role: "Lead Researcher" },
    "Sravya": { strengths: ["Python", "Machine Learning", "PyTorch"], role: "ML Engineer" },
    "Amrutha": { strengths: ["3D Modeling", "CAD/CAM", "Mechanical Design"], role: "Hardware Designer" },
};

export const ACHIEVEMENTS_DATA: Achievement[] = [
    { badge: "Fast Finisher", owner: "Lakshiya" },
    { badge: "Creative Mind", owner: "Amrutha" },
];

export const CHAT_MESSAGES_DATA: ChatMessage[] = [
    { sender: 'system', scope: 'group', text: 'Welcome to the AI Research Initiative chat!' }
];

// ICONS

// FIX: Replaced JSX with React.createElement to be compatible with .ts file extension.
export const HomeIcon = (props: React.SVGProps<SVGSVGElement>) => (
    React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...props },
        React.createElement('path', { d: "m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" }),
        React.createElement('polyline', { points: "9 22 9 12 15 12 15 22" })
    )
);

export const GroupIcon = (props: React.SVGProps<SVGSVGElement>) => (
    React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...props },
        React.createElement('path', { d: "M3 7V5a2 2 0 0 1 2-2h2" }),
        React.createElement('path', { d: "M17 3h2a2 2 0 0 1 2 2v2" }),
        React.createElement('path', { d: "M21 17v2a2 2 0 0 1-2 2h-2" }),
        React.createElement('path', { d: "M7 21H5a2 2 0 0 1-2-2v-2" }),
        React.createElement('rect', { width: "7", height: "5", x: "7", y: "7", rx: "1" }),
        React.createElement('rect', { width: "7", height: "5", x: "10", y: "12", rx: "1" })
    )
);

export const FileTextIcon = (props: React.SVGProps<SVGSVGElement>) => (
    React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...props },
        React.createElement('path', { d: "M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" }),
        React.createElement('polyline', { points: "14 2 14 8 20 8" }),
        React.createElement('line', { x1: "16", y1: "13", x2: "8", y2: "13" }),
        React.createElement('line', { x1: "16", y1: "17", x2: "8", y2: "17" }),
        React.createElement('line', { x1: "10", y1: "9", x2: "8", y2: "9" })
    )
);

export const PresentationIcon = (props: React.SVGProps<SVGSVGElement>) => (
    React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...props },
        React.createElement('path', { d: "M2 3h20" }),
        React.createElement('path', { d: "M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3" }),
        React.createElement('path', { d: "m7 21 5-5 5 5" })
    )
);

export const TimelineIcon = (props: React.SVGProps<SVGSVGElement>) => (
    React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...props },
        React.createElement('polyline', { points: "22 12 18 12 15 21 9 3 6 12 2 12" })
    )
);

export const BrainCircuitIcon = (props: React.SVGProps<SVGSVGElement>) => (
    React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...props },
        React.createElement('path', { d: "M12 2a4.5 4.5 0 0 0-4.5 4.5v1.4a.5.5 0 0 0 .5.5h8a.5.5 0 0 0 .5-.5V6.5A4.5 4.5 0 0 0 12 2Z" }),
        React.createElement('path', { d: "M11 12.5a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-1a.5.5 0 0 1-.5-.5Z" }),
        React.createElement('path', { d: "M4.5 10.5a.5.5 0 0 0-.5.5v1a.5.5 0 0 0 .5.5h1a.5.5 0 0 0 .5-.5v-1a.5.5 0 0 0-.5-.5Z" }),
        React.createElement('path', { d: "M18.5 10.5a.5.5 0 0 0-.5.5v1a.5.5 0 0 0 .5.5h1a.5.5 0 0 0 .5-.5v-1a.5.5 0 0 0-.5-.5Z" }),
        React.createElement('path', { d: "M9 18a1 1 0 0 1-1-1v-1.5a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 .5.5V17a1 1 0 0 1-1 1Z" }),
        React.createElement('path', { d: "M15 18a1 1 0 0 0 1-1v-1.5a.5.5 0 0 0-.5-.5h-1a.5.5 0 0 0-.5.5V17a1 1 0 0 0 1 1Z" }),
        React.createElement('path', { d: "M12 22a2.5 2.5 0 0 1-2.5-2.5v-2.5a.5.5 0 0 1 .5-.5h4a.5.5 0 0 1 .5.5v2.5A2.5 2.5 0 0 1 12 22Z" }),
        React.createElement('path', { d: "M17.5 8.5a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 .5.5v4a.5.5 0 0 1-.5.5h-1a.5.5 0 0 1-.5-.5Z" }),
        React.createElement('path', { d: "M6.5 8.5a.5.5 0 0 0-.5-.5h-1a.5.5 0 0 0-.5.5v4a.5.5 0 0 0 .5.5h1a.5.5 0 0 0 .5-.5Z" }),
        React.createElement('path', { d: "M14 13.2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1Z" }),
        React.createElement('path', { d: "M6 13.2a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1v-2a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1Z" })
    )
);

export const AwardIcon = (props: React.SVGProps<SVGSVGElement>) => (
    React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...props },
        React.createElement('circle', { cx: "12", cy: "8", r: "6" }),
        React.createElement('path', { d: "M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" })
    )
);

export const UserIcon = (props: React.SVGProps<SVGSVGElement>) => (
    React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...props },
        React.createElement('path', { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" }),
        React.createElement('circle', { cx: "12", cy: "7", r: "4" })
    )
);

export const LogOutIcon = (props: React.SVGProps<SVGSVGElement>) => (
    React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...props },
        React.createElement('path', { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" }),
        React.createElement('polyline', { points: "16 17 21 12 16 7" }),
        React.createElement('line', { x1: "21", x2: "9", y1: "12", y2: "12" })
    )
);

export const TrendingUpIcon = (props: React.SVGProps<SVGSVGElement>) => (
    React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...props },
        React.createElement('polyline', { points: "22 7 13.5 15.5 8.5 10.5 2 17" }),
        React.createElement('polyline', { points: "16 7 22 7 22 13" })
    )
);

export const TimerIcon = (props: React.SVGProps<SVGSVGElement>) => (
    React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...props },
        React.createElement('line', { x1: "10", x2: "14", y1: "2", y2: "2" }),
        React.createElement('line', { x1: "12", x2: "12", y1: "5", y2: "9" }),
        React.createElement('circle', { cx: "12", cy: "14", r: "8" })
    )
);

export const PencilIcon = (props: React.SVGProps<SVGSVGElement>) => (
    React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...props },
        React.createElement('line', { x1: "18", x2: "22", y1: "2", y2: "6" }),
        React.createElement('path', { d: "M7.5 20.5 19 9l-4-4L3.5 16.5 2 22z" })
    )
);

export const Logo = (props: React.SVGProps<SVGSVGElement>) => (
    React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...props },
        React.createElement('path', { d: "M8 3H2v15h7c1.7 0 3 1.3 3 3V7c0-2.2-1.8-4-4-4Z" }),
        React.createElement('path', { d: "m16 12 2 2 4-4" }),
        React.createElement('path', { d: "M22 6V3h-6c-2.2 0-4 1.8-4 4v14c0-1.7 1.3-3 3-3h7v-2.3" })
    )
);