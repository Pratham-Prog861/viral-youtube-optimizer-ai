import React from 'react';

export const CTA: React.FC = () => {
    const scrollToTool = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        document.querySelector('#tool')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section id="cta" className="py-20">
            <div className="container mx-auto px-4 md:px-8">
                <div className="bg-gradient-to-r from-cyan-500 to-indigo-500 rounded-xl p-10 md:p-16 text-center shadow-2xl shadow-cyan-500/20">
                    <h2 className="text-3xl md:text-4xl font-extrabold text-white">Ready to Grow Your Channel?</h2>
                    <p className="text-slate-200 mt-4 max-w-2xl mx-auto">
                        Stop leaving views on the table. Start creating content that gets noticed.
                    </p>
                    <a 
                        href="#tool"
                        onClick={scrollToTool}
                        className="mt-8 inline-block bg-white text-slate-900 font-bold py-3 px-8 rounded-lg transition duration-300 transform hover:scale-105"
                    >
                        Start Optimizing Now
                    </a>
                </div>
            </div>
        </section>
    );
};