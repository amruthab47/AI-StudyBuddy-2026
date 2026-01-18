
import React, { useRef, useEffect, useState } from 'react';
import { TeamMember } from '../types';

const ToolButton: React.FC<{
    onClick: () => void;
    isActive: boolean;
    children: React.ReactNode;
    title: string;
}> = ({ onClick, isActive, children, title }) => (
    <button
        title={title}
        onClick={onClick}
        className={`w-12 h-12 flex items-center justify-center rounded-lg transition-colors ${
            isActive ? 'bg-blue-600 text-white' : 'bg-gray-700 hover:bg-gray-600'
        }`}
    >
        {children}
    </button>
);

const SizeButton: React.FC<{
    onClick: () => void;
    size: number;
    isActive: boolean;
}> = ({ onClick, size, isActive }) => (
    <button
        onClick={onClick}
        className={`w-12 h-12 flex items-center justify-center rounded-lg transition-colors ${
            isActive ? 'bg-blue-600' : 'bg-gray-700 hover:bg-gray-600'
        }`}
    >
        <div className="bg-white rounded-full" style={{ width: size, height: size }}></div>
    </button>
);


const EraserIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21H7Z"/>
        <path d="M22 21H7"/>
        <path d="m5 12 5 5"/>
    </svg>
);

const TrashIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 6h18"/>
        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
    </svg>
);


export const Whiteboard: React.FC<{ teamMembers: TeamMember[] }> = ({ teamMembers }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const contextRef = useRef<CanvasRenderingContext2D | null>(null);

    const [isDrawing, setIsDrawing] = useState(false);
    const [color, setColor] = useState('#FFFFFF');
    const [size, setSize] = useState(5);
    const [tool, setTool] = useState<'marker' | 'eraser'>('marker');
    const [membersWithAccess, setMembersWithAccess] = useState<string[]>([]);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        // For high DPI screens
        const dpr = window.devicePixelRatio || 1;
        const rect = canvas.getBoundingClientRect();
        canvas.width = rect.width * dpr;
        canvas.height = rect.height * dpr;
        
        const context = canvas.getContext('2d');
        if (!context) return;

        context.scale(dpr, dpr);
        context.lineCap = 'round';
        context.lineJoin = 'round';
        context.strokeStyle = color;
        context.lineWidth = size;
        contextRef.current = context;
    }, []);

    useEffect(() => {
        if(contextRef.current) {
            contextRef.current.strokeStyle = color;
            contextRef.current.lineWidth = size;
            contextRef.current.globalCompositeOperation = tool === 'eraser' ? 'destination-out' : 'source-over';
        }
    }, [color, size, tool]);

    const getCoords = (event: React.MouseEvent<HTMLCanvasElement>): { offsetX: number, offsetY: number } => {
        const canvas = canvasRef.current;
        if (!canvas) return { offsetX: 0, offsetY: 0 };
        const rect = canvas.getBoundingClientRect();
        return {
            offsetX: event.clientX - rect.left,
            offsetY: event.clientY - rect.top
        };
    };

    const startDrawing = (event: React.MouseEvent<HTMLCanvasElement>) => {
        if (!contextRef.current) return;
        const { offsetX, offsetY } = getCoords(event);
        contextRef.current.beginPath();
        contextRef.current.moveTo(offsetX, offsetY);
        setIsDrawing(true);
    };

    const finishDrawing = () => {
        if (!contextRef.current) return;
        contextRef.current.closePath();
        setIsDrawing(false);
    };

    const draw = (event: React.MouseEvent<HTMLCanvasElement>) => {
        if (!isDrawing || !contextRef.current) return;
        const { offsetX, offsetY } = getCoords(event);
        contextRef.current.lineTo(offsetX, offsetY);
        contextRef.current.stroke();
    };
    
    const clearCanvas = () => {
        const canvas = canvasRef.current;
        const context = contextRef.current;
        if (canvas && context) {
            context.clearRect(0, 0, canvas.width, canvas.height);
        }
    };
    
    const toggleAccess = (memberId: string) => {
        setMembersWithAccess(prev => 
            prev.includes(memberId) 
                ? prev.filter(id => id !== memberId)
                : [...prev, memberId]
        );
    };

    const colors = ['#FFFFFF', '#ef4444', '#3b82f6', '#22c55e', '#f97316', '#eab308'];
    const sizes = [2, 5, 10, 20];

    return (
        <div className="flex flex-col h-full">
            <h1 className="text-4xl font-bold mb-4">Collaborative Whiteboard</h1>
            <div className="flex flex-1 gap-4 overflow-hidden">
                {/* Toolbar */}
                <div className="bg-gray-800 p-4 rounded-lg flex flex-col">
                    <div className="overflow-y-auto space-y-4 pr-2">
                        <div className="space-y-2">
                            <h3 className="text-sm font-semibold text-gray-400">Color</h3>
                            {colors.map(c => (
                                <ToolButton key={c} title={c} onClick={() => { setColor(c); setTool('marker'); }} isActive={tool === 'marker' && color === c}>
                                    <div className="w-6 h-6 rounded-full border-2 border-gray-500" style={{ backgroundColor: c }}></div>
                                </ToolButton>
                            ))}
                        </div>
                        <div className="border-t border-gray-700 my-2"></div>
                        <div className="space-y-2">
                            <h3 className="text-sm font-semibold text-gray-400">Size</h3>
                            {sizes.map(s => (
                                <SizeButton key={s} onClick={() => setSize(s)} size={s+4} isActive={size === s} />
                            ))}
                        </div>
                        <div className="border-t border-gray-700 my-2"></div>
                        <div className="space-y-2">
                            <h3 className="text-sm font-semibold text-gray-400">Tools</h3>
                            <ToolButton title="Eraser" onClick={() => setTool('eraser')} isActive={tool === 'eraser'}><EraserIcon /></ToolButton>
                            <ToolButton title="Clear All" onClick={clearCanvas} isActive={false}><TrashIcon /></ToolButton>
                        </div>
                    </div>
                </div>

                {/* Canvas */}
                <div className="flex-1 bg-gray-800 rounded-lg overflow-hidden">
                    <canvas
                        ref={canvasRef}
                        onMouseDown={startDrawing}
                        onMouseUp={finishDrawing}
                        onMouseLeave={finishDrawing}
                        onMouseMove={draw}
                        className="w-full h-full"
                    />
                </div>

                {/* Access Panel */}
                <div className="w-64 bg-gray-800 p-4 rounded-lg flex flex-col">
                    <h2 className="text-xl font-semibold mb-4">Team & Access</h2>
                    <div className="mb-4">
                        <h3 className="text-sm font-semibold text-blue-400 mb-2">Live Participants ({teamMembers.length})</h3>
                        <div className="space-y-2 text-sm">
                            {teamMembers.map(member => {
                                const hasAccess = membersWithAccess.includes(member.id);
                                return (
                                    <div key={member.id} className="flex items-center space-x-2">
                                        <span className={`w-2 h-2 rounded-full ${hasAccess ? 'bg-green-400 animate-pulse' : 'bg-gray-500'}`}></span>
                                        <p className="text-gray-300">{member.name}</p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                    <div className="border-t border-gray-700 pt-4 flex-1 overflow-y-auto">
                        <h3 className="text-sm font-semibold text-gray-400 mb-2">Manage Access</h3>
                        <div className="space-y-2">
                            {teamMembers.map(member => (
                                <div key={member.id} className="flex items-center justify-between bg-gray-700 p-2 rounded-lg">
                                    <span className="text-sm font-medium">{member.name}</span>
                                    <button 
                                        onClick={() => toggleAccess(member.id)}
                                        className={`px-3 py-1 text-xs font-bold rounded-full transition-colors ${
                                            membersWithAccess.includes(member.id)
                                                ? 'bg-red-600 hover:bg-red-700 text-white'
                                                : 'bg-green-600 hover:bg-green-700 text-white'
                                        }`}
                                    >
                                        {membersWithAccess.includes(member.id) ? 'Revoke' : 'Grant'}
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};