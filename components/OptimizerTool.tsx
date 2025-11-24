import React, { useState } from 'react';
import { UrlInputForm } from './UrlInputForm';
import { ResultsDisplay } from './ResultsDisplay';
import { SkeletonLoader } from './SkeletonLoader';
import { analyzeYouTubeUrl, generateThumbnailImage, generateChannelBannerImage } from '../services/geminiService';
import type { AnalysisResult, InputType, TextAnalysisResult, Thumbnail, AspectRatio } from '../types';

export function OptimizerTool() {
    const [url, setUrl] = useState('');
    const [inputType, setInputType] = useState<InputType>('video');
    const [isLoading, setIsLoading] = useState(false);
    const [results, setResults] = useState<AnalysisResult | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [retryingThumbnailIndex, setRetryingThumbnailIndex] = useState<number | null>(null);
    const [isRetryingBanner, setIsRetryingBanner] = useState(false);
    const [isThinkingModeEnabled, setThinkingModeEnabled] = useState(false);
    const [aspectRatio, setAspectRatio] = useState<AspectRatio>('16:9');


    const handleSubmit = async () => {
        if (!url) return;
        setIsLoading(true);
        setResults(null);
        setError(null);

        // Smooth scroll to loading area
        setTimeout(() => {
            const resultsElement = document.getElementById('results-area');
            if (resultsElement) {
                resultsElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }, 100);

        try {
            // Step 1: Get text analysis
            const textAnalysis: TextAnalysisResult = await analyzeYouTubeUrl(url, inputType, isThinkingModeEnabled);
            
            // Step 2: Generate images based on analysis
            if (inputType === 'video' && textAnalysis.suggestions.best_thumbnails) {
                const thumbnailPromises = textAnalysis.suggestions.best_thumbnails.map(thumb =>
                    generateThumbnailImage(thumb.concept, aspectRatio)
                );
                const generatedImages = await Promise.all(thumbnailPromises);

                const finalThumbnails: Thumbnail[] = textAnalysis.suggestions.best_thumbnails.map((thumb, index) => ({
                    concept: thumb.concept,
                    image: generatedImages[index], // Will be '' if generation failed
                }));
                
                setResults({
                    ...textAnalysis,
                    suggestions: {
                        ...textAnalysis.suggestions,
                        best_thumbnails: finalThumbnails,
                    },
                });
            } else if (inputType === 'channel' && textAnalysis.suggestions.channel_banner_concept) {
                const bannerImage = await generateChannelBannerImage(textAnalysis.suggestions.channel_banner_concept, aspectRatio);
                
                setResults({
                    ...textAnalysis,
                    suggestions: {
                        ...textAnalysis.suggestions,
                        best_thumbnails: textAnalysis.suggestions.best_thumbnails?.map(thumb => ({
                            concept: thumb.concept,
                            image: '',
                        })),
                        channel_banner_image: bannerImage, // Will be '' if generation failed
                    },
                });
            } else {
                 setResults({
                    ...textAnalysis,
                    suggestions: {
                        ...textAnalysis.suggestions,
                        best_thumbnails: textAnalysis.suggestions.best_thumbnails?.map(thumb => ({
                            concept: thumb.concept,
                            image: '',
                        }))
                    },
                 });
            }

        } catch (err) {
            console.error(err);
            const message = err instanceof Error ? err.message : 'An unknown error occurred.';
            setError(`Failed to generate content. Please check your URL and try again. Error: ${message}`);
        } finally {
            setIsLoading(false);
        }
    };
    
    const handleRetryThumbnail = async (index: number) => {
        if (!results || !results.suggestions.best_thumbnails) return;

        setRetryingThumbnailIndex(index);
        try {
            const concept = results.suggestions.best_thumbnails[index].concept;
            const newImage = await generateThumbnailImage(concept, aspectRatio);

            setResults(prevResults => {
                if (!prevResults || !prevResults.suggestions.best_thumbnails) return null;
                const newThumbnails = [...prevResults.suggestions.best_thumbnails];
                newThumbnails[index] = { ...newThumbnails[index], image: newImage };
                return {
                    ...prevResults,
                    suggestions: {
                        ...prevResults.suggestions,
                        best_thumbnails: newThumbnails
                    }
                };
            });
        } catch (err) {
            console.error('Failed to regenerate thumbnail:', err);
        } finally {
            setRetryingThumbnailIndex(null);
        }
    };

    const handleRetryBanner = async () => {
        if (!results || !results.suggestions.channel_banner_concept) return;

        setIsRetryingBanner(true);
        try {
            const concept = results.suggestions.channel_banner_concept;
            const newImage = await generateChannelBannerImage(concept, aspectRatio);
            setResults(prevResults => {
                if (!prevResults) return null;
                return {
                    ...prevResults,
                    suggestions: {
                        ...prevResults.suggestions,
                        channel_banner_image: newImage
                    }
                }
            });
        } catch (err) {
            console.error('Failed to regenerate banner:', err);
        } finally {
            setIsRetryingBanner(false);
        }
    };

    const showResults = isLoading || results || error;

    return (
        <div className="w-full max-w-5xl mx-auto">
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6 md:p-10 shadow-2xl shadow-cyan-900/20 transform transition-all duration-300 hover:shadow-cyan-900/30 hover:border-slate-600/50">
                <UrlInputForm
                    url={url}
                    setUrl={setUrl}
                    inputType={inputType}
                    setInputType={setInputType}
                    onSubmit={handleSubmit}
                    isLoading={isLoading}
                    isThinkingModeEnabled={isThinkingModeEnabled}
                    setThinkingModeEnabled={setThinkingModeEnabled}
                    aspectRatio={aspectRatio}
                    setAspectRatio={setAspectRatio}
                />
            </div>

            <div 
                id="results-area" 
                className={`transition-all duration-700 ease-in-out ${showResults ? 'mt-12 opacity-100 min-h-[400px]' : 'h-0 opacity-0 overflow-hidden mt-0'}`}
            >
                {isLoading && <SkeletonLoader inputType={inputType} />}
                
                {error && (
                    <div className="animate-fade-in-up bg-red-900/20 border border-red-500/30 p-6 rounded-xl flex items-center space-x-4">
                        <div className="bg-red-900/40 p-3 rounded-full text-red-400">
                             <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <div>
                             <h3 className="text-red-200 font-semibold">Generation Failed</h3>
                             <p className="text-red-300/80 text-sm mt-1">{error}</p>
                        </div>
                    </div>
                )}
                
                {results && !isLoading && (
                    <ResultsDisplay
                        results={results}
                        onRetryThumbnail={handleRetryThumbnail}
                        retryingThumbnailIndex={retryingThumbnailIndex}
                        onRetryBanner={handleRetryBanner}
                        isRetryingBanner={isRetryingBanner}
                    />
                )}
            </div>
        </div>
    );
}