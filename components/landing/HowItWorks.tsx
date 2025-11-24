import React, { useState, useEffect } from 'react';

const CheckIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="20 6 9 17 4 12" />
    </svg>
);

interface StepProps {
    number: string;
    title: string;
    delayClass: string;
    children: React.ReactNode;
    status: 'waiting' | 'active' | 'completed';
}

const Step: React.FC<StepProps> = ({ number, title, delayClass, children, status }) => {
    // Determine styles based on status
    const isCompleted = status === 'completed';
    const isActive = status === 'active';
    
    let circleClasses = "bg-slate-900 border-2 border-slate-700 text-slate-500";
    let textTitleClasses = "text-slate-500";
    let textBodyClasses = "text-slate-600";
    let glowEffect = "";

    if (isActive) {
        circleClasses = "bg-slate-900 border-2 border-cyan-500 text-cyan-400 scale-110 shadow-[0_0_20px_rgba(34,211,238,0.4)]";
        textTitleClasses = "text-white";
        textBodyClasses = "text-slate-300";
        glowEffect = "opacity-100";
    } else if (isCompleted) {
        circleClasses = "bg-cyan-500 border-2 border-cyan-500 text-white scale-100 shadow-[0_0_15px_rgba(34,211,238,0.2)]";
        textTitleClasses = "text-slate-200";
        textBodyClasses = "text-slate-400";
    }

    return (
        <div className={`relative pl-12 transition-all duration-500 ${delayClass}`}>
            {/* Background Glow for Active Step */}
            {isActive && (
                <div className="absolute left-0 top-0 w-8 h-8 rounded-full bg-cyan-400/20 blur-xl animate-pulse"></div>
            )}

            {/* Step Circle */}
            <div className={`absolute left-0 top-0 flex items-center justify-center w-8 h-8 rounded-full z-10 transition-all duration-500 ease-in-out ${circleClasses}`}>
                <div className="relative w-full h-full flex items-center justify-center">
                    {/* Number (fades out when completed) */}
                    <span className={`absolute transition-all duration-300 transform ${isCompleted ? 'scale-0 opacity-0' : 'scale-100 opacity-100'} font-bold`}>
                        {number}
                    </span>
                    {/* Checkmark (scales in when completed) */}
                    <span className={`absolute transition-all duration-300 transform ${isCompleted ? 'scale-100 opacity-100' : 'scale-0 opacity-0'}`}>
                        <CheckIcon className="w-4 h-4" />
                    </span>
                </div>
            </div>

            {/* Text Content */}
            <div className="transition-colors duration-500">
                <h3 className={`text-xl font-bold mb-2 transition-colors duration-500 ${textTitleClasses}`}>{title}</h3>
                <p className={`transition-colors duration-500 ${textBodyClasses}`}>{children}</p>
            </div>
        </div>
    );
};

export const HowItWorks: React.FC = () => {
    const [activeStep, setActiveStep] = useState(1);

    useEffect(() => {
        // Cycle through steps: 1 -> 2 -> 3 -> 4 (Done) -> 1
        const interval = setInterval(() => {
            setActiveStep((prev) => (prev >= 4 ? 1 : prev + 1));
        }, 2500); // Change step every 2.5 seconds

        return () => clearInterval(interval);
    }, []);

    // Helper to determine status for each step index (1-based)
    const getStatus = (stepNumber: number) => {
        if (activeStep > stepNumber) return 'completed';
        if (activeStep === stepNumber) return 'active';
        return 'waiting';
    };

    // Calculate progress line height
    // 3 steps = 2 segments. 
    // Step 1 active: 0% filled.
    // Step 2 active: 50% filled.
    // Step 3 active: 100% filled.
    // All done (4): 100% filled.
    const progressPercentage = Math.min(100, Math.max(0, (activeStep - 1) * 50));

    return (
        <section id="how-it-works" className="py-24 bg-slate-950/50">
            <div className="container mx-auto px-4 md:px-8">
                <div className="text-center max-w-2xl mx-auto mb-20 animate-fade-in-up">
                    <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">Viral Content in 3 Simple Steps</h2>
                    <p className="mt-4 text-slate-400 text-lg">Streamlined process designed for speed and impact.</p>
                </div>

                <div className="max-w-2xl mx-auto">
                    <div className="space-y-16 relative">
                        {/* Connecting Lines Container */}
                        <div className="absolute left-4 top-4 bottom-12 w-0.5 -z-10">
                            {/* Background Line */}
                            <div className="absolute inset-0 bg-slate-800/50 w-full h-full"></div>
                            
                            {/* Animated Progress Line */}
                            <div 
                                className="absolute top-0 left-0 w-full bg-cyan-500 shadow-[0_0_10px_rgba(34,211,238,0.5)] transition-all duration-1000 ease-in-out"
                                style={{ height: `${progressPercentage}%` }}
                            ></div>
                        </div>
                        
                        <Step 
                            number="1" 
                            title="Paste Your URL" 
                            delayClass="animation-delay-100"
                            status={getStatus(1)}
                        >
                            Provide a link to any YouTube video or channel. Our AI is ready to dive deep into your content strategy.
                        </Step>
                        
                        <Step 
                            number="2" 
                            title="Let the AI Analyze" 
                            delayClass="animation-delay-200"
                            status={getStatus(2)}
                        >
                           Our system analyzes the transcript, topics, and existing metadata to understand the core of your content.
                        </Step>
                        
                        <Step 
                            number="3" 
                            title="Optimize and Publish" 
                            delayClass="animation-delay-300"
                            status={getStatus(3)}
                        >
                           Receive a full set of optimized assets. Copy your new title and description, and download your favorite thumbnail.
                        </Step>
                    </div>
                </div>
            </div>
        </section>
    );
};