# Viral YouTube Optimizer AI

An AI-powered tool designed to supercharge your YouTube content strategy. This application analyzes YouTube videos and channels to generate viral-optimized titles, SEO-friendly descriptions, and high-quality, AI-generated thumbnail concepts to boost reach and engagement.

## 🚀 Features

- **Video Analysis**:

  - **Deep Content Understanding**: Uses Google Search grounding to understand the exact context of a video.
  - **Viral Title Generation**: Suggests high-CTR titles tailored to the video's topic.
  - **SEO Descriptions**: Generates optimized descriptions with relevant hashtags.
  - **Thumbnail Critique**: Analyzes the current thumbnail and identifies areas for improvement.
  - **AI Thumbnail Generation**: Creates 3 visually distinct, high-quality thumbnail concepts using **Imagen 3** (via Gemini API), focusing on emotional impact and curiosity.

- **Channel Analysis**:
  - **Comprehensive Audit**: Analyzes channel "About" page, recent videos, and popular content.
  - **Performance Metrics**: Aggregates subscriber count, view counts, and average performance.
  - **Strategic Recommendations**: Provides actionable advice on channel branding, content strategy, and future video ideas.
  - **Banner Generation**: Creates abstract, professional channel banner art concepts.

## 🛠️ Tech Stack

- **Frontend**: [React 19](https://react.dev/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **AI & Models**:
  - [Google Gemini API](https://ai.google.dev/) (`gemini-2.5-flash` for text analysis)
  - [Imagen 3](https://deepmind.google/technologies/imagen-3/) (`imagen-4.0-generate-001` for image generation)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Visualization**: [Recharts](https://recharts.org/)

## 🏁 Getting Started

Follow these steps to set up the project locally.

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- A Google Cloud Project with the **Gemini API** enabled.

### Installation

1.  **Clone the repository:**

    ```bash
    git clone https://github.com/pratham-prog861/viral-youtube-optimizer-ai.git
    cd viral-youtube-optimizer-ai
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    ```

3.  **Set up Environment Variables:**

    Create a `.env.local` file in the root directory and add your Google Gemini API key:

    ```env
    GEMINI_API_KEY=your_google_api_key_here
    ```

    _Note: Ensure your API key has permissions for both Gemini Flash and Imagen models._

### Running the App

Start the development server:

```bash
npm run dev
```

Open your browser and navigate to `http://localhost:5173` (or the port shown in your terminal).

## 📖 Usage

1.  **Enter a URL**: Paste a YouTube Video URL or a Channel URL into the input field.
2.  **Analyze**: Click the "Analyze" button.
3.  **Review Results**:
    - For **Videos**: View the generated titles, descriptions, and AI-generated thumbnail previews.
    - For **Channels**: See the channel audit, strategic advice, and banner concepts.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1.  Fork the project
2.  Create your feature branch (`git checkout -b feature/AmazingFeature`)
3.  Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4.  Push to the branch (`git push origin feature/AmazingFeature`)
5.  Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

```

```
