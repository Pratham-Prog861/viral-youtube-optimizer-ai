import React from 'react';
import { TitleIcon } from '../icons/TitleIcon';
import { DescriptionIcon } from '../icons/DescriptionIcon';
import { ImageIcon } from '../icons/ImageIcon';

interface FeatureCardProps {
    icon: React.ReactNode;
    title: string;
    delayClass: string;
    children: React.ReactNode;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, delayClass, children }) => (
    <div className={`glass-card p-8 rounded-2xl hover:bg-slate-800/60 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-[0_10px_30px_-10px_rgba(34,211,238,0.15)] hover:border-cyan-500/30 group animate-fade-in-up ${delayClass} opacity-0`}>
        <div className="flex items-center justify-center w-14 h-14 bg-slate-900 border border-slate-700 rounded-xl mb-6 shadow-lg group-hover:scale-110 group-hover:rotate-3 group-hover:border-cyan-500/50 group-hover:shadow-[0_0_15px_rgba(34,211,238,0.2)] transition-all duration-300">
            {icon}
        </div>
        <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors">{title}</h3>
        <p className="text-slate-400 leading-relaxed group-hover:text-slate-300 transition-colors">{children}</p>
    </div>
);

export const Features: React.FC = () => {
    return (
        <section id="features" className="py-24 relative">
             <div className="absolute inset-0 bg-slate-900/50 skew-y-3 transform origin-top-left -z-10"></div>
            <div className="container mx-auto px-4 md:px-8">
                <div className="text-center max-w-2xl mx-auto mb-16 animate-fade-in-up">
                    <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">The Ultimate YouTube Growth Toolkit</h2>
                    <p className="mt-4 text-slate-400 text-lg">Everything you need to capture attention from the first click.</p>
                </div>
                <div className="grid md:grid-cols-3 gap-8">
                    <FeatureCard 
                        icon={<TitleIcon className="w-7 h-7 text-cyan-400" />} 
                        title="AI-Powered Titles"
                        delayClass="animation-delay-100"
                    >
                        Generate dozens of click-worthy, SEO-friendly titles based on your video's content. Never run out of ideas again.
                    </FeatureCard>
                    <FeatureCard 
                        icon={<DescriptionIcon className="w-7 h-7 text-cyan-400" />} 
                        title="Optimized Descriptions"
                         delayClass="animation-delay-200"
                    >
                        Our AI crafts compelling descriptions with relevant keywords and calls-to-action to boost visibility and engagement.
                    </FeatureCard>
                    <FeatureCard 
                        icon={<ImageIcon className="w-7 h-7 text-cyan-400" />} 
                        title="Instant Thumbnails"
                         delayClass="animation-delay-300"
                    >
                        Get three unique, high-impact thumbnail concepts and generate the images instantly. Regenerate with one click.
                    </FeatureCard>
                </div>
            </div>
        </section>
    );
};