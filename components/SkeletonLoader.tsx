import React from 'react';
import type { InputType } from '../types';

interface SkeletonLoaderProps {
    inputType: InputType;
}

export const SkeletonLoader: React.FC<SkeletonLoaderProps> = ({ inputType }) => {
    return (
        <div className="animate-pulse space-y-10 w-full max-w-7xl mx-auto">
            
            {/* Thumbnails / Banner Section */}
            <div>
                <div className="h-8 w-64 bg-slate-800 rounded mb-6 border-l-4 border-slate-700"></div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="bg-slate-800/50 rounded-lg overflow-hidden border border-slate-800 h-full flex flex-col">
                            <div className="aspect-video bg-slate-800 w-full relative overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-slate-700/30 to-transparent skew-x-12 translate-x-[-150%] animate-[shimmer_1.5s_infinite]"></div>
                            </div>
                            <div className="p-4 space-y-3 flex-grow">
                                <div className="h-4 bg-slate-800 rounded w-1/3"></div>
                                <div className="h-3 bg-slate-800 rounded w-full"></div>
                                <div className="h-3 bg-slate-800 rounded w-5/6"></div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Title Section */}
            <div>
                 <div className="flex justify-between items-center mb-3">
                    <div className="h-8 w-48 bg-slate-800 rounded border-l-4 border-slate-700"></div>
                    <div className="h-8 w-20 bg-slate-800 rounded"></div>
                </div>
                <div className="bg-slate-800/50 p-6 rounded-lg border border-slate-800">
                    <div className="h-6 bg-slate-800 rounded w-3/4"></div>
                </div>
            </div>

            {/* Description Section */}
            <div>
                 <div className="flex justify-between items-center mb-3">
                    <div className="h-8 w-56 bg-slate-800 rounded border-l-4 border-slate-700"></div>
                    <div className="h-8 w-20 bg-slate-800 rounded"></div>
                </div>
                <div className="bg-slate-800/50 p-6 rounded-lg border border-slate-800 space-y-3">
                    <div className="h-3 bg-slate-800 rounded w-full"></div>
                    <div className="h-3 bg-slate-800 rounded w-full"></div>
                    <div className="h-3 bg-slate-800 rounded w-5/6"></div>
                    <div className="h-3 bg-slate-800 rounded w-4/6"></div>
                </div>
            </div>

            {/* Strategy Section */}
            <div>
                 <div className="h-8 w-40 bg-slate-800 rounded mb-4 border-l-4 border-slate-700"></div>
                 <div className="bg-slate-800/50 p-6 rounded-lg border border-slate-800 space-y-3">
                    <div className="h-3 bg-slate-800 rounded w-full"></div>
                    <div className="h-3 bg-slate-800 rounded w-11/12"></div>
                </div>
            </div>
            
            <style>{`
                @keyframes shimmer {
                    from { transform: translateX(-150%) skewX(-12deg); }
                    to { transform: translateX(150%) skewX(-12deg); }
                }
            `}</style>
        </div>
    );
};