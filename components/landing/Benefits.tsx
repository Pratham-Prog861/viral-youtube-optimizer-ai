import React from 'react';
import { ClockIcon } from '../icons/ClockIcon';
import { TargetIcon } from '../icons/TargetIcon';
import { ChartIcon } from '../icons/ChartIcon';

interface BenefitItemProps {
    icon: React.ReactNode;
    title: string;
    delayClass: string;
    children: React.ReactNode;
}

const BenefitItem: React.FC<BenefitItemProps> = ({ icon, title, delayClass, children }) => (
    <div className={`flex items-start space-x-5 group animate-fade-in-up ${delayClass} opacity-0 hover:bg-slate-800/30 p-4 rounded-xl transition-colors duration-300 -mx-4`}>
        <div className="flex-shrink-0 flex items-center justify-center w-14 h-14 bg-slate-900 border border-slate-700 rounded-xl group-hover:border-cyan-500/50 group-hover:bg-slate-800 group-hover:scale-110 group-hover:shadow-[0_0_15px_rgba(34,211,238,0.3)] transition-all duration-300 shadow-lg">
            {icon}
        </div>
        <div>
            <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">{title}</h3>
            <p className="text-slate-400 leading-relaxed group-hover:text-slate-300 transition-colors">{children}</p>
        </div>
    </div>
);

export const Benefits: React.FC = () => {
    return (
        <section id="benefits" className="py-24">
            <div className="container mx-auto px-4 md:px-8">
                <div className="grid md:grid-cols-2 gap-16 items-center">
                    <div className="space-y-6">
                       <BenefitItem icon={<ClockIcon className="w-7 h-7 text-cyan-400" />} title="Save Hours of Work" delayClass="animation-delay-100">
                            Eliminate brainstorming and guesswork. Generate a full content strategy in the time it takes to drink your coffee.
                        </BenefitItem>
                         <BenefitItem icon={<TargetIcon className="w-7 h-7 text-cyan-400" />} title="Boost Your Click-Through Rate" delayClass="animation-delay-200">
                            With titles and thumbnails designed for maximum impact, you'll attract more viewers from search, browse, and suggested videos.
                        </BenefitItem>
                         <BenefitItem icon={<ChartIcon className="w-7 h-7 text-cyan-400" />} title="Rank Higher in Search" delayClass="animation-delay-300">
                            Our AI understands YouTube SEO. Get descriptions packed with relevant keywords to help your videos get discovered.
                        </BenefitItem>
                    </div>
                     <div className="text-center md:text-left animate-fade-in-up animation-delay-300">
                        <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
                            Work Smarter, <br/><span className="text-cyan-400">Not Harder</span>
                        </h2>
                        <p className="mt-6 text-slate-400 text-lg leading-relaxed">
                            Focus on creating amazing content. Let us handle the optimization. Our AI is trained on viral trends to give you an unfair advantage.
                        </p>
                         <a 
                            href="#tool"
                            onClick={(e) => {
                                e.preventDefault();
                                document.querySelector('#tool')?.scrollIntoView({ behavior: 'smooth' });
                            }}
                            className="mt-10 inline-flex items-center justify-center bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-4 px-8 rounded-xl transition duration-300 shadow-[0_0_20px_rgba(8,145,178,0.3)] hover:shadow-[0_0_30px_rgba(8,145,178,0.5)] hover:-translate-y-1 group"
                        >
                            Start Optimizing Now
                            <svg className="w-5 h-5 ml-2 -mr-1 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path></svg>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};