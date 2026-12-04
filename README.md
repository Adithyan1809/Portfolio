<div align="center">

# ⚡ Adithyan Prakash — Engineering Portfolio

### *Interactive Systems Portfolio, Architecture Case Studies, Technical Blog & AI Playground*

[![Live Website](https://img.shields.io/badge/Live%20Site-adithyanp.me-10b981?style=for-the-badge&logo=vercel&logoColor=white)](https://adithyanp.me)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Framer Motion](https://img.shields.io/badge/Framer%20Motion-12-0055FF?style=for-the-badge&logo=framer&logoColor=white)](https://www.framer.com/motion/)
[![Vercel Serverless](https://img.shields.io/badge/Vercel-Edge%20%2B%20API-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com/)

*Source repository for [**adithyanp.me**](https://adithyanp.me) — showcasing production computer vision pipelines, distributed backends, deterministic LLM architectures, interactive client-side system simulators, and long-form engineering notes.*

</div>

---

## ✨ Key Highlights

- **Interactive AI & Systems Lab (`/lab`):**
  - **Edge Vision Concurrency Simulator (`LatencyCalculator`):** Model dynamic batching (`B = 1..32`), NVDEC decoding, and TensorRT FP16/INT8 quantization across up to 120 live RTSP camera feeds.
  - **Constrained Finite-State Decoder (`ConstrainedDecoderSimulator`):** Step through grammar-guided logit masking (`-∞` invalid token masking) for deterministic, hallucination-safe JSON generation.
- **Deep Architecture Case Studies:** Dedicated interactive deep-dives with React Flow diagrams (`@xyflow/react`) for:
  - [`ResumePilot`](https://adithyanp.me/projects/resumepilot) — 75-engine truth-preserving AI career intelligence platform
  - [`Project IRIS`](https://adithyanp.me/projects/project-iris) — 90+ live RTSP/ONVIF camera edge biometric pipeline (`< 4ms` FAISS retrieval)
  - [`Mustering Event System`](https://adithyanp.me/projects/mustering-system) — IEEE-submitted distributed YOLOv8 + FaceNet512 + DeepSORT accountability system
- **Built-in AI Portfolio Assistant (`api/chat.js`):** Floating chat widget backed by a Vercel serverless function (`POST /api/chat`) and local Vite dev middleware using Google Gemini (`gemini-3.1-flash-lite` fallback chain).
- **Engineering Blog & Auto-Generated RSS (`/blog`, `public/rss.xml`):** Markdown posts in `src/content/posts/` with KaTeX math, PrismJS syntax highlighting, Giscus comments, and automated RSS generation on every build (`scripts/generate-rss.js`).
- **Power-User UX & Telemetry:** `Ctrl+K` Command Palette (`cmdk`), Web Audio synthesized UI sound effects (`useSoundEffects`), Lenis smooth scrolling, live GitHub activity calendar (`react-github-calendar`), and adaptive desktop/mobile layouts (`DesktopApp.jsx` & `MobileApp.jsx`).
- **7-Suite Verification Harness (`tests/suite.js`):** Validates asset integrity, section IDs, route parity, external link & secret hygiene, consistency checks, accessibility/SEO tags, and `dist/` build chunks.

---

## 🏗️ Application Architecture

```mermaid
flowchart TB
    Browser["Client Browser<br/>DesktopApp.jsx / MobileApp.jsx"] -->|Static Assets & SPA| Vercel["Vercel Edge & Routing<br/>vercel.json"]
    Browser -->|POST /api/chat| Serverless["Vercel Serverless / Vite Dev Middleware<br/>api/chat.js"]
    Serverless -->|OpenAI-Compatible REST| Gemini["Google Gemini API<br/>(Flash Lite / Flash Fallback)"]

    subgraph BuildPipeline ["Build & Content Pipeline"]
        MD["src/content/posts/*.md"] -->|prebuild: generate-rss.js| RSS["public/rss.xml"]
        React["React 19 + Vite 8 + Rollup Chunks"] --> Dist["dist/ Bundle"]
    end
```

---

## 📁 Project Structure

```text
Portfolio/
├── api/
│   └── chat.js                 # Vercel serverless Gemini chat proxy with model fallback
├── public/
│   ├── profile.webp            # Hero portrait
│   ├── resume.pdf              # Embedded downloadable resume
│   ├── rss.xml                 # Auto-generated RSS feed (via prebuild)
│   └── og-image.svg
├── scripts/
│   └── generate-rss.js         # Markdown frontmatter parser -> public/rss.xml
├── src/
│   ├── components/
│   │   ├── blog/widgets/       # LatencyCalculator & ConstrainedDecoderSimulator
│   │   ├── About.jsx
│   │   ├── ChatWidget.jsx      # AI assistant widget
│   │   ├── CommandPalette.jsx  # Ctrl+K quick navigation
│   │   ├── Contact.jsx         # Web3Forms contact integration
│   │   ├── Experience.jsx
│   │   ├── FeaturedProjects.jsx
│   │   ├── LiveDashboard.jsx   # Telemetry clock & metrics strip
│   │   └── Skills.jsx
│   ├── content/posts/          # Technical blog markdown articles
│   ├── hooks/useSoundEffects.js# Web Audio synthesizer
│   ├── mobile/                 # Dedicated mobile viewports & case studies
│   ├── pages/                  # Home, Projects, Case Studies, Blog, Lab, Garden, Now, Uses, About, Contact
│   ├── DesktopApp.jsx
│   └── main.jsx
├── tests/
│   └── suite.js                # 7-suite integrity, security, SEO & build verification
├── package.json
├── vercel.json                 # SPA & /api/* rewrites
└── vite.config.js              # Manual Rollup chunking + dev /api/chat plugin
```

---

## 🚀 Getting Started

### 1. Clone & Install

```bash
git clone https://github.com/Adithyan1809/Portfolio.git
cd Portfolio
npm install
```

### 2. Configure Environment Variables (Optional for AI Chat)

Create a `.env` file in the project root to enable `/api/chat` locally:

```env
GEMINI_API_KEY=your_gemini_api_key
# Optional override:
GEMINI_MODEL=gemini-3.1-flash-lite
```

### 3. Run Development Server, Build & Verification Suite

```bash
# Start Vite dev server (includes /api/chat middleware)
npm run dev

# Run ESLint
npm run lint

# Build production bundle (runs scripts/generate-rss.js first)
npm run build

# Run the 7-suite verification harness (requires dist/ from npm run build)
npm test
```

---

## 🌐 Deployment

Configured for one-click deployment on **Vercel** via [`vercel.json`](./vercel.json), routing `/api/*` to serverless functions and all client routes to `index.html`, with custom domain **`adithyanp.me`**.

---

<div align="center">

Crafted by **[Adithyan Prakash](https://adithyanp.me)** · [GitHub](https://github.com/Adithyan1809) · [LinkedIn](https://linkedin.com/in/adithyan-prakash)

</div>
