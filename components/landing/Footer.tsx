import React from 'react';
import { SparklesIcon } from '../icons/SparklesIcon';

export const Footer: React.FC = () => {
    return (
        <footer className="bg-slate-900 border-t border-slate-800">
            <div className="container mx-auto px-4 md:px-8 py-8">
                <div className="flex flex-col md:flex-row justify-between items-center">
                    <div className="flex items-center space-x-3 mb-4 md:mb-0">
                        <SparklesIcon className="w-6 h-6 text-cyan-400" />
                        <span className="text-lg font-bold text-white">Viral Optimizer AI</span>
                    </div>
                    <div className="text-sm text-slate-400">
                        &copy; {new Date().getFullYear()} Viral Optimizer AI. All Rights Reserved.
                    </div>
                </div>
            </div>
        </footer>
    );
};