
import React, { useState } from 'react';
import type { AnalysisResult } from '../types';
import { ThumbnailCard } from './ThumbnailCard';
import { CopyIcon } from './icons/CopyIcon';
import { RetryIcon } from './icons/RetryIcon';
import { DownloadIcon } from './icons/DownloadIcon';
import { UsersIcon } from './icons/UsersIcon';
import { EyeIcon } from './icons/EyeIcon';
import { TrendingUpIcon } from './icons/TrendingUpIcon';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';


interface ResultsDisplayProps {
    results: AnalysisResult;
    onRetryThumbnail: (index: number) => void;
    retryingThumbnailIndex: number | null;
    onRetryBanner: () => void;
    isRetryingBanner: boolean;
}

const StatCard: React.FC<{ icon: React.ReactNode; label: string; value: string; }> = ({ icon, label, value }) => (
    <div className="bg-slate-900/70 p-4 rounded-lg border border-slate-700 flex items-center space-x-4">
        <div className="bg-slate-800 p-3 rounded-full">
            {icon}
        </div>
        <div>
            <p className="text-sm text-slate-400">{label}</p>
            <p className="text-2xl font-bold text-white">{value}</p>
        </div>
    </div>
);


export const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ results, onRetryThumbnail, retryingThumbnailIndex, onRetryBanner, isRetryingBanner }) => {
    const { suggestions, input_type, sources } = results;
    const [titleCopied, setTitleCopied] = useState(false);
    const [descriptionCopied, setDescriptionCopied] = useState(false);

    const handleCopy = (text: string, type: 'title' | 'description') => {
        navigator.clipboard.writeText(text).then(() => {
            if (type === 'title') {
                setTitleCopied(true);
                setTimeout(() => setTitleCopied(false), 2000);
            } else {
                setDescriptionCopied(true);
                setTimeout(() => setDescriptionCopied(false), 2000);
            }
        });
    };

    const handleDownloadBanner = () => {
        if (!suggestions.channel_banner_image) return;
        const link = document.createElement('a');
        link.href = suggestions.channel_banner_image;
        link.download = `channel-banner-${Date.now()}.jpg`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const renderVideoResults = () => (
        <div>
            <h2 className="text-2xl font-bold text-white mb-4 border-l-4 border-cyan-400 pl-3">AI-Generated Thumbnails</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {suggestions.best_thumbnails?.map((thumbnail, index) => (
                    <ThumbnailCard 
                        key={index} 
                        thumbnail={thumbnail} 
                        onRetry={() => onRetryThumbnail(index)}
                        isRetrying={retryingThumbnailIndex === index}
                    />
                ))}
            </div>
        </div>
    );

    const renderChannelResults = () => {
         // Helper to parse values like "1.2M", "50.5K" into numbers
        const parseStatValue = (value: string): number => {
            if (!value || value === 'N/A') return 0;
            const upperCaseValue = value.toUpperCase();
            const num = parseFloat(upperCaseValue);
            if (isNaN(num)) return 0;
            if (upperCaseValue.endsWith('M')) {
                return num * 1_000_000;
            }
            if (upperCaseValue.endsWith('K')) {
                return num * 1_000;
            }
            return num;
        };
        
        // Generate mock historical data based on the final analytics numbers
        const generateHistoricalData = () => {
            if (!suggestions.channel_analytics) return [];
            
            const finalSubs = parseStatValue(suggestions.channel_analytics.subscriber_count);
            const finalTotalViews = parseStatValue(suggestions.channel_analytics.total_views);
            const finalAvgViews = parseStatValue(suggestions.channel_analytics.average_views);

            const data = Array.from({ length: 6 }, (_, i) => {
                const month = new Date();
                month.setMonth(month.getMonth() - (5 - i));
                // Create a growth factor that starts smaller and ends at 1
                const factor = 0.5 + 0.5 * (i / 5); 
                return {
                    name: month.toLocaleString('default', { month: 'short' }),
                    subscribers: Math.round(finalSubs * factor * (0.9 + Math.random() * 0.2)), // Add some randomness
                    totalViews: Math.round(finalTotalViews * factor * (0.9 + Math.random() * 0.2)),
                    avgViews: Math.round(finalAvgViews * factor * (0.9 + Math.random() * 0.2)),
                };
            });
             // Ensure the last data point matches the fetched analytics exactly
            data[5] = { ...data[5], subscribers: finalSubs, totalViews: finalTotalViews, avgViews: finalAvgViews };
            
            return data;
        };

        const historicalData = generateHistoricalData();
    
        return (
            <>
                {suggestions.channel_analytics && (
                    <div className="space-y-10">
                        <div>
                             <h2 className="text-2xl font-bold text-white mb-4 border-l-4 border-cyan-400 pl-3">Channel Growth Trajectory</h2>
                             <div className="bg-slate-900/70 p-4 rounded-lg border border-slate-700">
                                <ResponsiveContainer width="100%" height={300}>
                                    <LineChart data={historicalData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                                        <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                                        <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => new Intl.NumberFormat('en-US', { notation: 'compact', compactDisplay: 'short' }).format(value as number)} />
                                        <Tooltip
                                            contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '0.5rem' }}
                                            labelStyle={{ color: '#cbd5e1' }}
                                            formatter={(value: number, name: string) => [new Intl.NumberFormat('en-US').format(value), name.charAt(0).toUpperCase() + name.slice(1)]}
                                        />
                                        <Legend wrapperStyle={{ fontSize: '14px', paddingTop: '20px' }} />
                                        <Line type="monotone" dataKey="subscribers" name="Subscribers" stroke="#22d3ee" strokeWidth={2} dot={{ r: 3 }} activeDot={{ r: 6 }} />
                                        <Line type="monotone" dataKey="avgViews" name="Avg. Views" stroke="#14b8a6" strokeWidth={2} dot={{ r: 3 }} activeDot={{ r: 6 }} />
                                        {/* Total Views might have a much larger scale, let's keep it on the same axis for simplicity unless it becomes unreadable */}
                                        <Line type="monotone" dataKey="totalViews" name="Total Views" stroke="#818cf8" strokeWidth={2} dot={{ r: 3 }} activeDot={{ r: 6 }} />
                                    </LineChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        <div>
                            <h2 className="text-2xl font-bold text-white mb-4 border-l-4 border-cyan-400 pl-3">Current Channel Analytics</h2>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <StatCard 
                                    icon={<UsersIcon className="w-6 h-6 text-cyan-400" />}
                                    label="Subscribers"
                                    value={suggestions.channel_analytics.subscriber_count}
                                />
                                <StatCard 
                                    icon={<EyeIcon className="w-6 h-6 text-cyan-400" />}
                                    label="Total Views"
                                    value={suggestions.channel_analytics.total_views}
                                />
                                <StatCard 
                                    icon={<TrendingUpIcon className="w-6 h-6 text-cyan-400" />}
                                    label="Avg. Views"
                                    value={suggestions.channel_analytics.average_views}
                                />
                            </div>
                        </div>
                    </div>
                )}
                {suggestions.channel_banner_concept && (
                    <div>
                        <h2 className="text-2xl font-bold text-white mb-4 border-l-4 border-cyan-400 pl-3">Suggested Channel Banner</h2>
                        <div className="bg-slate-800 rounded-lg overflow-hidden shadow-lg border border-slate-700">
                             {suggestions.channel_banner_image ? (
                                <img src={suggestions.channel_banner_image} alt="AI-generated channel banner" className="w-full h-auto aspect-video object-cover" />
                             ) : (
                                <div className="aspect-video bg-slate-900 flex flex-col items-center justify-center p-4">
                                    <p className="text-slate-400 text-center font-semibold">Banner generation failed.</p>
                                    <p className="text-slate-500 text-sm text-center">Please try regenerating the image.</p>
                                </div>
                             )}
                             <div className="p-4">
                                <h3 className="font-semibold text-slate-300 mb-2">Concept:</h3>
                                <p className="text-sm text-slate-400 mb-4">{suggestions.channel_banner_concept}</p>
                                <div className="flex gap-3">
                                     <button
                                        onClick={handleDownloadBanner}
                                        disabled={!suggestions.channel_banner_image || isRetryingBanner}
                                        className="flex-1 flex items-center justify-center bg-slate-700 hover:bg-slate-600 disabled:bg-slate-800 disabled:text-slate-500 disabled:cursor-not-allowed text-slate-200 font-bold py-2 px-4 rounded-lg transition duration-200"
                                    >
                                        <DownloadIcon className="w-4 h-4 mr-2" />
                                        Download
                                    </button>
                                     <button
                                        onClick={onRetryBanner}
                                        disabled={isRetryingBanner}
                                        className="flex-1 flex items-center justify-center bg-slate-700 hover:bg-slate-600 disabled:bg-slate-800 disabled:text-slate-500 disabled:cursor-not-allowed text-slate-200 font-bold py-2 px-4 rounded-lg transition duration-200"
                                    >
                                        <RetryIcon className={`w-4 h-4 mr-2 ${isRetryingBanner ? 'animate-spin' : ''}`} />
                                        {isRetryingBanner ? 'Regenerating...' : 'Regenerate'}
                                    </button>
                                </div>
                             </div>
                        </div>
                    </div>
                )}
                {suggestions.top_video_ideas && (
                     <div>
                        <h2 className="text-2xl font-bold text-white mb-4 border-l-4 border-cyan-400 pl-3">Top Viral Video Ideas</h2>
                        <div className="space-y-4">
                            {suggestions.top_video_ideas.map((idea, index) => (
                                <div key={index} className="bg-slate-900/70 p-4 rounded-lg border border-slate-700">
                                    <h3 className="text-lg font-semibold text-cyan-300">{idea.title}</h3>
                                    <p className="text-slate-400 mt-1">{idea.concept}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </>
        );
    }


    return (
        <div className="animate-fade-in space-y-10">
            {input_type === 'video' ? renderVideoResults() : renderChannelResults()}

            {/* Common Sections: Title, Description, Reason */}
            <div>
                <div className="flex justify-between items-center mb-3">
                    <h2 className="text-2xl font-bold text-white border-l-4 border-cyan-400 pl-3">
                        {input_type === 'video' ? 'Optimized Viral Title' : 'Optimized Channel Name'}
                    </h2>
                     <button
                        onClick={() => handleCopy(suggestions.best_title, 'title')}
                        className={`flex items-center space-x-2 text-slate-300 font-semibold py-2 px-3 rounded-md transition duration-200 text-sm ${titleCopied ? 'bg-green-600' : 'bg-slate-700 hover:bg-slate-600'}`}
                    >
                        <CopyIcon className="w-4 h-4" />
                        <span>{titleCopied ? 'Copied!' : 'Copy'}</span>
                    </button>
                </div>
                <div className="bg-slate-900/70 p-4 rounded-lg border border-slate-700">
                    <p className="text-lg font-semibold text-cyan-300">{suggestions.best_title}</p>
                </div>
            </div>

            <div>
                <div className="flex justify-between items-center mb-3">
                    <h2 className="text-2xl font-bold text-white border-l-4 border-cyan-400 pl-3">
                        {input_type === 'video' ? 'Optimized Viral Description' : 'Optimized Channel Description'}
                    </h2>
                     <button
                        onClick={() => handleCopy(suggestions.best_description, 'description')}
                        className={`flex items-center space-x-2 text-slate-300 font-semibold py-2 px-3 rounded-md transition duration-200 text-sm ${descriptionCopied ? 'bg-green-600' : 'bg-slate-700 hover:bg-slate-600'}`}
                    >
                        <CopyIcon className="w-4 h-4" />
                        <span>{descriptionCopied ? 'Copied!' : 'Copy'}</span>
                    </button>
                </div>
                <div className="bg-slate-900/70 p-4 rounded-lg border border-slate-700">
                    <p className="text-slate-300 whitespace-pre-wrap">{suggestions.best_description}</p>
                </div>
            </div>

            <div>
                <h2 className="text-2xl font-bold text-white mb-3 border-l-4 border-cyan-400 pl-3">The Viral Strategy</h2>
                 <div className="bg-slate-900/70 p-4 rounded-lg border border-slate-700">
                    <p className="text-slate-300">{suggestions.reason}</p>
                </div>
            </div>

            {/* Sources Section */}
            {sources && sources.length > 0 && (
                <div>
                    <h2 className="text-2xl font-bold text-white mb-3 border-l-4 border-cyan-400 pl-3">Sources & Grounding</h2>
                    <div className="bg-slate-900/70 p-4 rounded-lg border border-slate-700">
                        <p className="text-sm text-slate-400 mb-3">The AI used the following sources to analyze the content:</p>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {sources.map((source, index) => (
                                <li key={index} className="flex items-center">
                                    <span className="w-1.5 h-1.5 bg-cyan-500 rounded-full mr-2"></span>
                                    <a 
                                        href={source.uri} 
                                        target="_blank" 
                                        rel="noopener noreferrer" 
                                        className="text-sm text-cyan-400 hover:text-cyan-300 hover:underline truncate transition-colors"
                                    >
                                        {source.title || source.uri}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            )}
        </div>
    );
};
