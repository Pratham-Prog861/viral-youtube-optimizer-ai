import React, { useState } from 'react';

interface FaqItemProps {
    question: string;
    answer: string;
}

const FaqItem: React.FC<FaqItemProps> = ({ question, answer }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="border-b border-slate-800">
            <button
                className="w-full flex justify-between items-center text-left py-5"
                onClick={() => setIsOpen(!isOpen)}
            >
                <span className="text-lg font-medium text-white">{question}</span>
                <svg
                    className={`w-5 h-5 text-slate-400 transform transition-transform ${isOpen ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                </svg>
            </button>
            <div
                className={`grid transition-all duration-300 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
            >
                <div className="overflow-hidden">
                     <p className="text-slate-400 pb-5 pr-4">
                        {answer}
                    </p>
                </div>
            </div>
        </div>
    );
};

export const FAQ: React.FC = () => {
    const faqs = [
        {
            question: "How does the AI analyze my video?",
            answer: "Our AI uses advanced models to analyze the video's transcript, title, and description. It understands the content, context, and sentiment to provide recommendations that are highly relevant and effective."
        },
        {
            question: "Can I use this for any language?",
            answer: "Yes, our AI is multilingual and can analyze content in most major languages. For best results, ensure your video has accurate captions or a clear transcript available."
        },
        {
            question: "Are the generated thumbnails unique?",
            answer: "Absolutely. Each thumbnail is generated from scratch based on the unique concepts created by the analysis AI. You won't find these images anywhere else."
        },
        {
            question: "What is 'Thinking Mode'?",
            answer: "'Thinking Mode' is an advanced feature available on our paid plans. It uses a more powerful AI model that performs deeper, more creative analysis, often resulting in more nuanced and clever content strategies. It's perfect for complex topics or highly competitive niches."
        }
    ];

    return (
        <section id="faq" className="py-20 bg-slate-900/70">
            <div className="container mx-auto px-4 md:px-8">
                 <div className="text-center max-w-2xl mx-auto mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-white">Frequently Asked Questions</h2>
                </div>
                <div className="max-w-3xl mx-auto">
                    {faqs.map((faq, index) => (
                        <FaqItem key={index} question={faq.question} answer={faq.answer} />
                    ))}
                </div>
            </div>
        </section>
    );
};