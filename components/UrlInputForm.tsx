
import React from 'react';
import type { InputType, AspectRatio } from '../types';
import { SparklesIcon } from './icons/SparklesIcon';
import { BrainIcon } from './icons/BrainIcon';

interface UrlInputFormProps {
    url: string;
    setUrl: (url: string) => void;
    inputType: InputType;
    setInputType: (type: InputType) => void;
    onSubmit: () => void;
    isLoading: boolean;
    isThinkingModeEnabled: boolean;
    setThinkingModeEnabled: (enabled: boolean) => void;
    aspectRatio: AspectRatio;
    setAspectRatio: (ratio: AspectRatio) => void;
}

export const UrlInputForm: React.FC<UrlInputFormProps> = ({
    url,
    setUrl,
    inputType,
    setInputType,
    onSubmit,
    isLoading,
    isThinkingModeEnabled,
    setThinkingModeEnabled,
    aspectRatio,
    setAspectRatio,
}) => {
    const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
        if (event.key === 'Enter') {
            onSubmit();
        }
    };

    const aspectRatios: AspectRatio[] = ['16:9', '9:16', '4:3', '3:4', '1:1'];

    return (
        <div className="space-y-6">
            <div>
                <label htmlFor="url-input" className="block text-sm font-medium text-slate-400 mb-2">
                    YouTube Video or Channel URL
                </label>
                <input
                    id="url-input"
                    type="text"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="e.g., https://www.youtube.com/watch?v=..."
                    className="w-full bg-slate-900 border border-slate-600 rounded-lg px-4 py-3 text-slate-200 placeholder-slate-500 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition duration-200"
                    disabled={isLoading}
                />
            </div>

            <div className="flex items-center space-x-4">
                <span className="text-sm font-medium text-slate-400">Content Type:</span>
                <div className="flex items-center">
                    <input
                        id="video-type"
                        type="radio"
                        name="inputType"
                        value="video"
                        checked={inputType === 'video'}
                        onChange={() => setInputType('video')}
                        className="h-4 w-4 text-cyan-500 bg-slate-700 border-slate-600 focus:ring-cyan-500"
                        disabled={isLoading}
                    />
                    <label htmlFor="video-type" className="ml-2 block text-sm text-slate-300">
                        Video
                    </label>
                </div>
                <div className="flex items-center">
                    <input
                        id="channel-type"
                        type="radio"
                        name="inputType"
                        value="channel"
                        checked={inputType === 'channel'}
                        onChange={() => setInputType('channel')}
                        className="h-4 w-4 text-cyan-500 bg-slate-700 border-slate-600 focus:ring-cyan-500"
                        disabled={isLoading}
                    />
                    <label htmlFor="channel-type" className="ml-2 block text-sm text-slate-300">
                        Channel
                    </label>
                </div>
            </div>

            {/* Advanced Options */}
            <div className="border-t border-slate-700 pt-6 space-y-4">
                 <h3 className="text-md font-semibold text-slate-300">Advanced Options</h3>
                 <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    {/* Thinking Mode Toggle */}
                    <div className="flex items-center">
                        <label htmlFor="thinking-mode-toggle" className="flex items-center cursor-pointer">
                            <div className="relative">
                                <input type="checkbox" id="thinking-mode-toggle" className="sr-only" checked={isThinkingModeEnabled} onChange={() => setThinkingModeEnabled(!isThinkingModeEnabled)} disabled={isLoading}/>
                                <div className={`block w-14 h-8 rounded-full transition ${isThinkingModeEnabled ? 'bg-cyan-600' : 'bg-slate-700'}`}></div>
                                <div className={`dot absolute left-1 top-1 bg-white w-6 h-6 rounded-full transition-transform ${isThinkingModeEnabled ? 'translate-x-6' : ''}`}></div>
                            </div>
                            <div className="ml-3 text-slate-300 flex items-center">
                                <BrainIcon className="w-5 h-5 mr-2 text-cyan-400" />
                                <span className="text-sm font-medium">Thinking Mode</span>
                            </div>
                        </label>
                    </div>

                    {/* Aspect Ratio Selector */}
                    <div className="flex items-center">
                        <label htmlFor="aspect-ratio-select" className="block text-sm font-medium text-slate-400 mr-3">
                            Aspect Ratio:
                        </label>
                        <select
                            id="aspect-ratio-select"
                            value={aspectRatio}
                            onChange={(e) => setAspectRatio(e.target.value as AspectRatio)}
                            disabled={isLoading}
                            className="bg-slate-900 border border-slate-600 rounded-lg pl-3 pr-8 py-2 text-sm text-slate-200 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition duration-200"
                        >
                            {aspectRatios.map(ratio => (
                                <option key={ratio} value={ratio}>{ratio}</option>
                            ))}
                        </select>
                    </div>
                </div>
            </div>


            <button
                onClick={onSubmit}
                disabled={isLoading || !url}
                className="w-full flex items-center justify-center bg-cyan-600 hover:bg-cyan-500 disabled:bg-slate-700 disabled:text-slate-500 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition duration-300 transform hover:scale-105 disabled:scale-100"
            >
                {isLoading ? (
                    'Generating...'
                ) : (
                    <>
                        <SparklesIcon className="w-5 h-5 mr-2" />
                        Generate Viral Content
                    </>
                )}
            </button>
        </div>
    );
};