import React from 'react';
import { OptimizerTool } from '../OptimizerTool';

export const Hero: React.FC = () => {
    return (
        <section id="home" className="relative container mx-auto px-4 md:px-8 pt-28 pb-20 md:py-32 text-center overflow-hidden">
             {/* Background Gradients with animation */}
             <div className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cyan-500/10 rounded-full blur-[100px] animate-pulse"></div>
             <div className="absolute bottom-0 right-0 translate-x-1/2 translate-y-1/2 w-[800px] h-[800px] bg-indigo-500/10 rounded-full blur-[100px] animate-pulse animation-delay-3000"></div>
            
            <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center">
                <div className="animate-fade-in-up">
                    <div className="animate-float inline-block">
                        <span className="inline-block py-1 px-3 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-bold tracking-wider uppercase mb-6 shadow-[0_0_10px_rgba(34,211,238,0.2)] hover:bg-cyan-500/20 transition-colors cursor-default">
                            Powered by Gemini 2.5 Flash
                        </span>
                    </div>
                    <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tighter mb-6 leading-[1.1]">
                        Go Viral, <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400">Faster</span>.
                    </h1>
                    <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-12 leading-relaxed">
                        Stop guessing what works. Paste your YouTube URL and let our AI engineer <span className="text-slate-200 font-semibold">viral-optimized titles, descriptions, and photorealistic thumbnails</span> in seconds.
                    </p>
                </div>

                <div id="tool" className="w-full text-left animate-fade-in-up animation-delay-200">
                    <OptimizerTool />
                </div>
            </div>
        </section>
    );
};