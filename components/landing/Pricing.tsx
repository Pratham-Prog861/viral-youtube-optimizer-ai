import React from 'react';

const CheckIcon = () => (
    <svg className="w-5 h-5 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
    </svg>
);

const PricingCard = ({ plan, price, description, features, isFeatured = false }: { plan: string, price: string, description: string, features: string[], isFeatured?: boolean }) => (
    <div className={`p-8 rounded-xl border ${isFeatured ? 'bg-slate-800 border-cyan-500' : 'bg-slate-900/50 border-slate-800'}`}>
        <h3 className="text-2xl font-bold text-white">{plan}</h3>
        <p className="text-slate-400 mt-2">{description}</p>
        <p className="text-5xl font-extrabold text-white mt-6">{price}<span className="text-lg font-medium text-slate-400">/mo</span></p>
        <ul className="space-y-4 mt-8 text-slate-300">
            {features.map((feature, index) => (
                <li key={index} className="flex items-start space-x-3">
                    <CheckIcon />
                    <span>{feature}</span>
                </li>
            ))}
        </ul>
        <button className={`w-full mt-8 py-3 rounded-lg font-bold transition-colors ${isFeatured ? 'bg-cyan-600 hover:bg-cyan-500 text-white' : 'bg-slate-700 hover:bg-slate-600 text-slate-200'}`}>
            Get Started
        </button>
    </div>
);

export const Pricing: React.FC = () => {
    return (
        <section id="pricing" className="py-20">
            <div className="container mx-auto px-4 md:px-8">
                <div className="text-center max-w-2xl mx-auto mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-white">Find the Perfect Plan</h2>
                    <p className="mt-4 text-slate-400">Whether you're just starting out or running a media empire, we've got a plan that fits.</p>
                </div>

                <div className="grid lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
                    <PricingCard 
                        plan="Hobbyist"
                        price="$0"
                        description="Perfect for getting started."
                        features={[
                            '5 analyses per month',
                            'Basic title & description generation',
                            'Standard thumbnail concepts',
                        ]}
                    />
                    <PricingCard 
                        plan="Creator"
                        price="$29"
                        description="For serious creators ready to grow."
                        features={[
                            '100 analyses per month',
                            'Advanced AI models ("Thinking Mode")',
                            'Channel-wide analysis',
                            'Priority support',
                        ]}
                        isFeatured={true}
                    />
                    <PricingCard 
                        plan="Enterprise"
                        price="Custom"
                        description="For agencies and brands."
                        features={[
                            'Unlimited analyses',
                            'Team access',
                            'API access for integrations',
                            'Dedicated account manager',
                        ]}
                    />
                </div>
            </div>
        </section>
    );
};