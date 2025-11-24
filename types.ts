
export type InputType = 'video' | 'channel';
export type AspectRatio = '16:9' | '9:16' | '4:3' | '3:4' | '1:1';

export interface Thumbnail {
    concept: string;
    image: string; // This will be a base64 data URL
}

export interface VideoIdea {
    title: string;
    concept: string;
}

export interface ChannelAnalytics {
    subscriber_count: string;
    total_views: string;
    average_views: string;
}

export interface Source {
    title: string;
    uri: string;
}

export interface Suggestions {
    // Shared
    best_title: string;
    best_description: string;
    reason: string;

    // For video
    best_thumbnails?: Thumbnail[];

    // For channel
    top_video_ideas?: VideoIdea[];
    channel_banner_concept?: string;
    channel_banner_image?: string; // Generated base64 data URL
    channel_analytics?: ChannelAnalytics;
}

export interface AnalysisResult {
    input_type: InputType;
    analysis_summary: string;
    suggestions: Suggestions;
    sources?: Source[];
}

// Type for the initial JSON response from Gemini (before image generation)
export interface TextAnalysisResult {
    input_type: InputType;
    analysis_summary: string;
    suggestions: {
         // Shared
        best_title: string;
        best_description: string;
        reason: string;
        
        // For video
        best_thumbnails?: Array<{ concept: string }>;

        // For channel
        top_video_ideas?: VideoIdea[];
        channel_banner_concept?: string;
        channel_analytics?: ChannelAnalytics;
    };
    sources?: Source[];
}
