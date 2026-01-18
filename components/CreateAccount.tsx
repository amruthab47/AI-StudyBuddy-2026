
import React, { useState } from 'react';
import { Logo } from '../constants';

interface CreateAccountProps {
    onNavigateToLogin: () => void;
}

export const CreateAccount: React.FC<CreateAccountProps> = ({ onNavigateToLogin }) => {
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [passwordStrength, setPasswordStrength] = useState(0);

    const calculatePasswordStrength = (password: string): number => {
        if (!password) return 0;

        let score = 0;
        if (/[a-z]/.test(password)) score++;
        if (/[A-Z]/.test(password)) score++;
        if (/[0-9]/.test(password)) score++;
        if (/[^a-zA-Z0-9]/.test(password)) score++;

        if (password.length < 8) {
            // If it's short, it can't be more than weak (score 1)
            return Math.min(score, 1);
        }
        
        // If it has length, score is based on character types (up to 4)
        return score;
    };

    const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newPassword = e.target.value;
        setPassword(newPassword);
        setPasswordStrength(calculatePasswordStrength(newPassword));
    };


    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }
         if (passwordStrength < 3) {
            setError("Password is too weak. Please include uppercase, lowercase, numbers, and symbols.");
            return;
        }
        setError('');
        // In a real app, you would handle account creation here.
        alert("Account created successfully! Please log in.");
        onNavigateToLogin();
    };

    const strengthLevels = ['','Weak','Medium','Strong','Very Strong'];
    const strengthColors = ['bg-gray-600', 'bg-red-500', 'bg-orange-500', 'bg-yellow-500', 'bg-green-500'];
    const strengthColor = strengthColors[passwordStrength] || 'bg-gray-600';
    const strengthLabel = strengthLevels[passwordStrength] || '';

    return (
        <div className="min-h-screen bg-gray-900 flex flex-col items-center justify-center p-4">
            <div className="w-full max-w-md">
                <div className="bg-gray-800 rounded-2xl shadow-lg p-8">
                    <div className="flex flex-col items-center mb-6">
                        <Logo className="h-16 w-16 mb-4" />
                        <h1 className="text-3xl font-bold text-white">Create your Account</h1>
                        <p className="text-gray-400 mt-2">Join the AI Study Buddy Platform</p>
                    </div>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-gray-300">
                                Full Name
                            </label>
                            <div className="mt-1">
                                <input
                                    id="name"
                                    name="name"
                                    type="text"
                                    autoComplete="name"
                                    required
                                    className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                        </div>
                        <div>
                            <label htmlFor="email-create" className="block text-sm font-medium text-gray-300">
                                Email Address
                            </label>
                            <div className="mt-1">
                                <input
                                    id="email-create"
                                    name="email"
                                    type="email"
                                    autoComplete="email"
                                    required
                                    className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                        </div>
                        <div>
                            <label htmlFor="password-create" className="block text-sm font-medium text-gray-300">
                                Password
                            </label>
                            <div className="mt-1">
                                <input
                                    id="password-create"
                                    name="password"
                                    type="password"
                                    required
                                    value={password}
                                    onChange={handlePasswordChange}
                                    className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                            {password.length > 0 && (
                                <div className="flex items-center mt-2 space-x-1">
                                    <div className={`h-2 rounded-full flex-1 transition-colors ${passwordStrength >= 1 ? strengthColor : 'bg-gray-600'}`}></div>
                                    <div className={`h-2 rounded-full flex-1 transition-colors ${passwordStrength >= 2 ? strengthColor : 'bg-gray-600'}`}></div>
                                    <div className={`h-2 rounded-full flex-1 transition-colors ${passwordStrength >= 3 ? strengthColor : 'bg-gray-600'}`}></div>
                                    <div className={`h-2 rounded-full flex-1 transition-colors ${passwordStrength >= 4 ? strengthColor : 'bg-gray-600'}`}></div>
                                    <span className="text-xs font-medium text-gray-400 w-20 text-right shrink-0">{strengthLabel}</span>
                                </div>
                            )}
                        </div>
                        <div>
                            <label htmlFor="confirm-password" className="block text-sm font-medium text-gray-300">
                                Confirm Password
                            </label>
                            <div className="mt-1">
                                <input
                                    id="confirm-password"
                                    name="confirm-password"
                                    type="password"
                                    required
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                        </div>
                        {error && <p className="text-red-400 text-sm text-center">{error}</p>}
                        <button
                            type="submit"
                            className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-blue-500 transition-colors"
                        >
                            Create Account
                        </button>
                        <div className="text-sm text-center">
                            <a href="#" onClick={(e) => {e.preventDefault(); onNavigateToLogin();}} className="font-medium text-blue-500 hover:text-blue-400 transition-colors">
                                Already have an account? Sign In
                            </a>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};