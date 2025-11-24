
import { GoogleGenAI } from "@google/genai";
import type { InputType, TextAnalysisResult, AspectRatio, Source } from '../types';

// Initialization: Always use `new GoogleGenAI({apiKey: process.env.API_KEY!});`.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

// Model Selection: Use appropriate models for the task.
const textModel = 'gemini-2.5-flash';
const imageModel = 'imagen-4.0-generate-001';

function extractVideoId(url: string): string | null {
    const match = url.match(/(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/);
    return match ? match[1] : null;
}

export async function analyzeYouTubeUrl(url: string, inputType: InputType, isThinkingModeEnabled: boolean): Promise<TextAnalysisResult> {
    const videoId = extractVideoId(url);
    const likelyThumbnailUrl = videoId ? `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg` : 'Not found';

    const videoPrompt = `
        **OBJECTIVE:** Analyze the specific YouTube video at the provided URL to generate viral optimization assets. 
        
        **STEP 1: STRICT GROUNDING & CONTEXT VERIFICATION**
        *   **Action:** Use your Google Search tool to find the **EXACT** video title, channel name, and full transcript/description for: ${url}.
        *   **Constraint:** Do NOT guess. Do NOT hallucinate. If the video is about "PostgreSQL Installation", your output MUST be about "PostgreSQL Installation".

        **STEP 2: ANALYZE CURRENT THUMBNAIL & VISUALS**
        *   **Context:** The current thumbnail for this video is likely located here: ${likelyThumbnailUrl}.
        *   **Action:** Use Google Search (or your internal knowledge of the video) to determine what the *current* thumbnail looks like.
        *   **Analyze:** Is the current thumbnail text-heavy? Is it a screenshot? Does it feature a face? Is it high-quality or amateur?
        *   **Critique:** Identify *why* we are generating new ones. (e.g., "Current thumbnail is too dark," "Text is unreadable," "Lacks emotion").

        **STEP 3: GENERATE OUTPUT (JSON)**
        Based on the content and your analysis of the *current* thumbnail, generate:

        1.  **analysis_summary**: A concise summary of the *actual* video content. **CRITICAL:** You MUST include a 1-sentence critique of the current thumbnail style at the end of this summary.
        2.  **best_title**: A viral, high-CTR title.
        3.  **best_description**: A SEO-optimized description with hashtags.
        4.  **reason**: Why this strategy works for *this specific topic*.
        5.  **best_thumbnails**: Generate 3 **VISUALLY DISTINCT** concepts tailored to the video's Genre.
            *   **STRATEGY:** Focus on **EMOTIONAL IMPACT** and **CURIOSITY**. Use specific emotional triggers like **Excitement, Fear (of missing out/failure), or Surprise**.
            *   **Basis:** These concepts must be an **UPGRADE** or **PIVOT** from the *current* thumbnail you analyzed.
            *   *Concept 1 (High-Stakes / Fear):* Visually represent the consequence of failure or the magnitude of a risk. Use dramatic shadows and high contrast. If technical, show a "Critical Error" or "Broken" state that demands a fix.
            *   *Concept 2 (Pure Excitement / Success):* A "Victory Moment" or "Mind-Blowing Result". High saturation, dynamic action, or an expression of pure awe. Show the *result* that everyone wants.
            *   *Concept 3 (The "What is that?" / Surprise):* A visual anomaly or a hidden secret revealed. Use a shallow depth of field to focus on a specific, intriguing object or detail that defies explanation.
            *   **Visual Description:** Write the 'concept' as a detailed *visual scene description* for a photographer. **CRITICAL:** Describe the facial expression (micro-expressions like widened eyes, furrowed brow) and the exact lighting mood.
            *   **Style:** "High-end DSLR Photography". Describe texture (skin pores, fabric), lighting (Rembrandt, rim light), and depth of field. Avoid "AI smooth" looks.
    `;

    const channelPrompt = `
        **Analysis Steps:**
        1.  **Primary Search & Data Gathering:** Perform Google searches to gather the following information from the channel URL:
            *   The text content from the channel's "About" page.
            *   The titles and topics of its 5 most recent videos.
            *   The titles and topics of its 5 most popular videos.
            *   The current subscriber count, total channel views, and estimate the average views per video.
        2.  **Content Summary:** Synthesize the gathered data into a concise 'analysis_summary' describing the channel's niche, content style, and target audience.
        3.  **Analytics:** Populate the 'channel_analytics' object. Format numbers as strings (e.g., "1.2M", "50.5K"). Use "N/A" if a metric cannot be found.
        4.  **Strategic Recommendations:** Based on your analysis, generate an optimized 'best_title' (channel name), 'best_description', three new 'top_video_ideas', and a concept for a 'channel_banner_concept'. 
            *   **Banner Concept:** The banner concept must be abstract or metaphorical and MUST NOT include or name any real, specific people. Focus on branding, colors, and vibe.
        5.  **Justification:** Write a compelling 'reason' explaining how your recommendations will help the channel grow based on its existing successful content and niche.`;
    
    // Select the specific instructions based on input type
    const specificInstructions = inputType === 'video' ? videoPrompt : channelPrompt;

    const prompt = `
        **ROLE:** You are a Senior YouTube Strategist. Your goal is accuracy and virality.
        
        ${specificInstructions}

        **CRITICAL INSTRUCTION:**
        1.  Your entire response MUST be a single, valid JSON object.
        2.  **VERIFY THE TOPIC:** If the URL is a specific tutorial (e.g., "Installing Postgres"), ALL titles, descriptions, and thumbnail concepts MUST be about that specific topic.
        3.  Do not include markdown formatting (like \`\`\`json) in your response. Just the raw JSON string.

        **URL to Analyze:** ${url}
        
        **JSON Output Schema:**
        {
          "input_type": "${inputType}",
          "analysis_summary": "...",
          "suggestions": {
            "best_title": "...",
            "best_description": "...",
            "reason": "..."${inputType === 'video' ? ',' : ''}
            ${inputType === 'video' ? '"best_thumbnails": [{"concept": "..."}, {"concept": "..."}, {"concept": "..."}]' : ''}${inputType === 'channel' ? ',' : ''}
            ${inputType === 'channel' ? `"channel_analytics": {"subscriber_count": "...", "total_views": "...", "average_views": "..."}, "top_video_ideas": [{"title": "...", "concept": "..."}, {"title": "...", "concept": "..."}, {"title": "...", "concept": "..."}], "channel_banner_concept": "..."` : ''}
          }
        }
    `;
    
    const config: any = {
        tools: [{googleSearch: {}}],
    };

    if (isThinkingModeEnabled) {
        config.thinkingConfig = { thinkingBudget: 24576 }; // Max for gemini-2.5-flash
    }

    const response = await ai.models.generateContent({
        model: textModel,
        contents: prompt,
        config: config,
    });

    const jsonString = response.text;

    // Extract grounding chunks (sources)
    const sources: Source[] = [];
    const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
    if (chunks) {
        chunks.forEach((chunk: any) => {
            if (chunk.web?.uri && chunk.web?.title) {
                sources.push({ title: chunk.web.title, uri: chunk.web.uri });
            }
        });
    }
    // Dedup sources
    const uniqueSources = Array.from(new Map(sources.map(item => [item.uri, item])).values());


    try {
        // Find the start and end of the JSON object to handle cases where the model
        // might ignore instructions and add extra text.
        const startIndex = jsonString.indexOf('{');
        const endIndex = jsonString.lastIndexOf('}');
        
        if (startIndex === -1 || endIndex === -1 || endIndex < startIndex) {
            console.error("No valid JSON object found in the response:", jsonString);
            throw new Error("No valid JSON object found in the AI's response.");
        }

        const jsonSubstring = jsonString.substring(startIndex, endIndex + 1);
        const parsedJson = JSON.parse(jsonSubstring);
        
        // Inject sources into the result
        parsedJson.sources = uniqueSources;

        return parsedJson as TextAnalysisResult;
    } catch (e) {
        console.error("Failed to parse JSON response:", jsonString);
        const errorMessage = e instanceof Error ? e.message : String(e);
        throw new Error(`The AI returned data in an unexpected format. Details: ${errorMessage}`);
    }
}


export async function generateThumbnailImage(concept: string, aspectRatio: AspectRatio): Promise<string> {
    // Advanced Prompt Engineering for "Anti-AI" Look
    const prompt = `
        Create a raw, authentic, high-end YouTube thumbnail photograph.
        
        **Subject Scene:** ${concept}
        
        **PHOTOGRAPHY SPECIFICATIONS (Human-Like Realism):**
        *   **Emotion & Atmosphere:** Capture the specific emotion described in the scene (e.g., awe, fear, excitement). The atmosphere should reinforce this feeling through lighting and color.
        *   **Camera Gear:** Shot on Sony A7R IV with a 50mm f/1.2 GM lens.
        *   **Texture & Detail:** EMPHASIZE SKIN TEXTURE. Visible pores, slight imperfections, peach fuzz, realistic hair strands. Do not airbrush. If there is clothing, show fabric weave.
        *   **Lighting:** Use a realistic studio setup or natural window light. Avoid "glowing" or "volumetric" CGI lighting. Use "Rembrandt lighting" or "Split lighting" for drama.
        *   **Color Grading:** "Fujifilm simulation" or "Kodak Portra 400" look. Rich, deep colors but natural saturation. Slight film grain is acceptable to break the digital smoothness.
        *   **Depth:** Natural optical bokeh (background blur), not a digital blur filter.
        
        **STRICT NEGATIVE PROMPTS (Avoid these artifacts):**
        *   NO smooth/plastic/waxy skin.
        *   NO "Unreal Engine 5" or "Octane Render" look.
        *   NO cartoon, anime, illustration, or painting styles.
        *   NO deformed hands or extra fingers.
        *   NO text, watermarks, or logos overlaying the image.
        *   NO overly symmetrical faces.
        
        **Goal:** The image should look like it was taken by a professional photographer for a high-budget magazine editorial or a top-tier tech YouTuber (e.g., MKBHD style or MrBeast IRL style), NOT generated by AI.
    `;
    
    try {
        const response = await ai.models.generateImages({
            model: imageModel,
            prompt: prompt,
            config: {
                numberOfImages: 1,
                aspectRatio: aspectRatio,
                outputMimeType: 'image/jpeg',
            },
        });

        if (response.generatedImages && response.generatedImages.length > 0 && response.generatedImages[0].image.imageBytes) {
            return `data:image/jpeg;base64,${response.generatedImages[0].image.imageBytes}`;
        } else {
            console.error('Image generation failed or returned no image for concept:', concept);
            return ''; // Return empty string on failure
        }
    } catch (error) {
        console.error('Error during thumbnail generation:', error);
        return ''; // Return empty string on error
    }
}

export async function generateChannelBannerImage(concept: string, aspectRatio: AspectRatio): Promise<string> {
    const prompt = `
        Create a professional, abstract YouTube channel banner art.
        
        **Concept:** "${concept}"
        
        **Design Rules:**
        - **Style:** Modern, sleek, digital abstract art. High-end texture (e.g., brushed metal, liquid gradient, geometric glass).
        - **Composition:** Central safe area focus.
        - **Constraints:** NO TEXT. NO FACES. NO REALISTIC OBJECTS. Focus on colors, shapes, and mood.
    `;

    try {
        const response = await ai.models.generateImages({
            model: imageModel,
            prompt: prompt,
            config: {
                numberOfImages: 1,
                aspectRatio: aspectRatio,
                outputMimeType: 'image/jpeg',
            },
        });

        if (response.generatedImages && response.generatedImages.length > 0 && response.generatedImages[0].image.imageBytes) {
            return `data:image/jpeg;base64,${response.generatedImages[0].image.imageBytes}`;
        } else {
            console.error('Banner image generation failed or returned no image for concept:', concept);
            return ''; // Return empty string on failure
        }
    } catch (error) {
        console.error('Error during banner generation:', error);
        return ''; // Return empty string on error
    }
}
