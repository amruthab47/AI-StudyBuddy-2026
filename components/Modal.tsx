import React from 'react';

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    children: React.ReactNode;
}

export const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-[100] p-4 backdrop-blur-sm animate-in fade-in duration-300">
            <div className="bg-gray-900 rounded-[2.5rem] shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col border border-gray-800 animate-in zoom-in-95 duration-300 overflow-hidden">
                <div className="flex justify-between items-center p-8 border-b border-gray-800 bg-gray-900/50">
                    <h2 className="text-3xl font-black text-white tracking-tight">{title}</h2>
                    <button onClick={onClose} className="text-gray-500 hover:text-white transition-colors text-4xl leading-none">&times;</button>
                </div>
                <div className="p-10 overflow-y-auto custom-scrollbar">
                    {children}
                </div>
            </div>
        </div>
    );
};