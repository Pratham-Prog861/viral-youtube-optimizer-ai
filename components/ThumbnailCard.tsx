import React from 'react';
import type { Thumbnail } from '../types';
import { RetryIcon } from './icons/RetryIcon';
import { DownloadIcon } from './icons/DownloadIcon';

interface ThumbnailCardProps {
    thumbnail: Thumbnail;
    onRetry: () => void;
    isRetrying: boolean;
}

export const ThumbnailCard: React.FC<ThumbnailCardProps> = ({ thumbnail, onRetry, isRetrying }) => {
    const handleDownload = () => {
        if (!thumbnail.image) return;
        
        const link = document.createElement('a');
        link.href = thumbnail.image;
        // Create a valid filename from the concept or default
        const filename = thumbnail.concept 
            ? `thumbnail-${thumbnail.concept.slice(0, 20).replace(/[^a-z0-9]/gi, '-').toLowerCase()}.jpg`
            : `thumbnail-${Date.now()}.jpg`;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div className="bg-slate-800 rounded-lg overflow-hidden shadow-lg border border-slate-700 flex flex-col justify-between transform transition duration-300 hover:scale-105 hover:shadow-cyan-500/20 group">
            <div className="relative overflow-hidden aspect-video bg-slate-900">
                {thumbnail.image ? (
                    <img src={thumbnail.image} alt="AI-generated thumbnail" className="w-full h-full object-cover transition-opacity duration-300" />
                ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-4">
                        <p className="text-slate-400 text-center font-semibold">Image generation failed.</p>
                        <p className="text-slate-500 text-sm text-center">Please try again.</p>
                    </div>
                )}
                
                {/* Loading Overlay */}
                {isRetrying && (
                    <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm flex flex-col items-center justify-center z-10 animate-fade-in">
                        <div className="relative mb-3">
                            {/* Track */}
                            <div className="w-12 h-12 border-4 border-slate-800 rounded-full"></div>
                            {/* Spinner */}
                            <div className="absolute top-0 left-0 w-12 h-12 border-4 border-cyan-400 rounded-full border-t-transparent animate-spin"></div>
                        </div>
                         <p className="text-cyan-400 text-sm font-semibold tracking-wide animate-pulse">Regenerating...</p>
                    </div>
                )}
            </div>
            <div className="p-4 flex flex-col flex-grow">
                <div className="flex-grow">
                     <h3 className="font-semibold text-slate-300 mb-2">Concept:</h3>
                     <p className="text-sm text-slate-400 line-clamp-3 group-hover:line-clamp-none transition-all duration-300">{thumbnail.concept}</p>
                </div>
                <div className="mt-4 flex gap-2">
                    <button
                        onClick={handleDownload}
                        disabled={!thumbnail.image || isRetrying}
                        className="flex-1 flex items-center justify-center bg-slate-700 hover:bg-slate-600 disabled:bg-slate-800 disabled:text-slate-500 disabled:cursor-not-allowed text-slate-200 font-bold py-2 px-2 rounded-lg transition duration-200 text-sm"
                        title="Download Image"
                    >
                        <DownloadIcon className="w-4 h-4 mr-2" />
                        Download
                    </button>
                    <button
                        onClick={onRetry}
                        disabled={isRetrying}
                        className="flex-1 flex items-center justify-center bg-slate-700 hover:bg-slate-600 disabled:bg-slate-800 disabled:text-slate-500 disabled:cursor-not-allowed text-slate-200 font-bold py-2 px-2 rounded-lg transition duration-200 text-sm"
                        title="Regenerate Image"
                    >
                        <RetryIcon className={`w-4 h-4 mr-2 ${isRetrying ? 'animate-spin' : ''}`} />
                        {isRetrying ? 'Retrying' : 'Retry'}
                    </button>
                </div>
            </div>
        </div>
    );
};
