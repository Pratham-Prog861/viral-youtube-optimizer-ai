import React from 'react';

const StarRating = ({ rating }: { rating: number }) => (
    <div className="flex items-center">
        {[...Array(5)].map((_, i) => (
            <svg key={i} className={`w-4 h-4 ${i < rating ? 'text-yellow-400' : 'text-slate-600'}`} fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
        ))}
    </div>
);


const TestimonialCard = ({ quote, name, details, rating }: { quote: string, name: string, details: string, rating: number }) => (
    <div className="bg-slate-900/50 p-6 rounded-xl border border-slate-800 h-full flex flex-col">
        <StarRating rating={rating} />
        <blockquote className="text-slate-300 mt-4 flex-grow">"{quote}"</blockquote>
        <footer className="mt-4">
            <p className="font-bold text-white">{name}</p>
            <p className="text-sm text-slate-400">{details}</p>
        </footer>
    </div>
);

export const Testimonials: React.FC = () => {
    return (
        <section id="testimonials" className="py-20 bg-slate-900/70">
            <div className="container mx-auto px-4 md:px-8">
                 <div className="text-center max-w-2xl mx-auto mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-white">Trusted by Creators of All Sizes</h2>
                    <p className="mt-4 text-slate-400">See what fellow YouTubers are saying about the impact on their channels.</p>
                </div>
                <div className="grid md:grid-cols-3 gap-8">
                    <TestimonialCard 
                        rating={5}
                        quote="This tool is a game-changer. My CTR on new videos has doubled since I started using the AI-generated titles and thumbnails."
                        name="Alex 'TechFlow' Rivera"
                        details="Tech YouTuber, 250K Subscribers"
                    />
                     <TestimonialCard 
                        rating={5}
                        quote="I used to spend hours brainstorming video ideas and titles. Now, I get better results in five minutes. Absolutely essential for any creator."
                        name="Jessica 'CozyCook' Chen"
                        details="Cooking Channel, 85K Subscribers"
                    />
                     <TestimonialCard 
                        rating={4}
                        quote="The channel analysis feature gave me clear, actionable steps to take. My average views are up 30% in just one month."
                        name="Ben 'GameSphere' Carter"
                        details="Gaming Channel, 1.2M Subscribers"
                    />
                </div>
            </div>
        </section>
    );
};