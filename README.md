# ArPose.
### AI-Powered Photography & Pose Discovery PWA
> *Every Pose Has a Story.*

**ArPose.** is a premium, installable Progressive Web Application (PWA) designed to help men and women discover photography poses, understand body positioning, master camera angles, and capture better photographs using their smartphones.

---

## 1. Product Vision & Principles

- **Photography-First Experience:** Pure focus on visual craft and body geometry.
- **Monochromatic Visual Identity:** Sophisticated palette (`#FFFFFF`, `#111111`, `#F7F7F7`, `#EAEAEA`, `#777777`, `#333333`). Every reference photograph is presented in high-contrast editorial monochrome.
- **Local-First Architecture:** Pose bookmarks, custom collections, and viewing history are stored strictly client-side on the device. No mandatory account or login required.
- **Optional Bring Your Own Key (BYOK) AI:** AI is an optional enhancement, not a prerequisite. The entire app works 100% offline with a built-in photography director engine. Users can supply their own keys for Groq (default/recommended), OpenAI, Google Gemini, or custom OpenAI-compatible endpoints.
- **PWA Ready:** Installable with offline caching via Service Worker and Web App Manifest.

---

## 2. Core Features

### 📸 Pose Discovery Library
- **Men Categories:** Casual, Streetwear, Formal, Traditional, Standing, Sitting, Portrait, Mirror Selfie, Travel, Gym, Outdoor, Couple.
- **Women Categories:** Casual, Traditional, Ethnic, Western, Fashion, Standing, Sitting, Portrait, Mirror Selfie, Travel, Outdoor, Couple.
- **Pose Information:** Difficulty (Easy / Medium / Advanced), recommended wardrobe, recommended setting, and popularity rating.
- **Step-by-Step Instructions:** Body positioning, hand placement, leg stance, head direction, facial expression, and spine posture.
- **Photography Guidance:** Camera angle & height, monochrome lighting direction, background depth, wardrobe recommendations, and composition grid rules.

### Camera Guide Viewfinder
- Real WebRTC camera stream via `navigator.mediaDevices.getUserMedia`.
- Front / Back camera switching and torch control where supported.
- Shutter countdown timer (`0s`, `3s`, `5s`, `10s`) with Web Audio API audio cues and haptic feedback.
- Grid overlays: **Rule of Thirds**, **Golden Ratio**, **Center Crosshair**, or **None**, plus gyroscope horizon tilt indicator.
- Aspect ratio crop modes (`Full`, `3:4`, `9:16`, `1:1`) and live EV exposure trim (`0.75x–1.30x`).
- **Translucent Reference Pose Ghost Overlay:** Align in real time with opacity, scale (`0.6x–1.4x`), horizontal mirror flip, high-contrast silhouette mode, and collapsible on-screen pose coaching cues.
- Dual capture workflow (Color + high-contrast Monochrome B&W) with Retake, JPG Download, Native Share, **IndexedDB Studio Roll** storage, and **AI Pose Critique**.

### 🧠 AI Photography Director & Custom Pose Upload (Optional BYOK)
- **Providers:** Groq (`Llama 4 Scout 17B Vision`, `Llama 4 Maverick 17B Vision`, `Qwen 3.8 27B Vision`, `Llama 3.3 70B`), OpenAI (`GPT-4o`, `GPT-4o Mini`), Google Gemini (`Gemini 3.8 Flash`, `Gemini 2.5 Flash`, `Gemini 2.0 Flash`), or Custom OpenAI-compatible endpoints via `/api/analyze-pose`.
- **Attach Custom Pose (+ AI Reverse-Engineering):** Upload any reference photograph from your device; compresses client-side and analyzes posture, hands, camera height, and lighting (using your BYOK Vision LLM or real Canvas Pixel Vision offline).
- **Zero Telemetry:** API keys stay in `localStorage` on your device with no third-party key database.
- **Photo Vision Critique:** Upload or send captured Studio Roll photos for scoring, alignment evaluation, lighting diagnosis, and next-pose suggestions.

### 🔍 Global Command Search & Studio Portability
- **`Ctrl+K` / `Cmd+K` Global Search:** Instant search across 51+ curated poses, user uploads, tips, and persisted recent searches.
- **Collections, Studio Roll & JSON Backup:** Bookmark favorites, organize custom collections, store captures in IndexedDB Studio Roll, and export/import full local library backups (`.json`).

### 📖 Educational Guides
- *The Geometry of Angles: Low, Eye, & High Perspectives*
- *Mastering Natural Light & The Golden Hour Gradient*
- *Smartphone Masterclass: Defeating Lens Distortion*
- *Defeating Awkwardness: Natural Micro-Movement Posing*

---

## 3. Platform Architect & Creator

**ArPose.** is independently architected and engineered by:

### **Aryan Singh**
*Creator & Lead Platform Architect*
- **Tagline:** Software Architect & Platform Engineer | Independent Filmmaker
- **Location:** Gorakhpur, Uttar Pradesh, India
- **Bio:** Software Architect and Independent Filmmaker specializing in zero-latency systems, local-first architectures, and high-craft digital products.
- **Portfolio:** [https://aryan-cine-dev-portfolio.vercel.app/](https://aryan-cine-dev-portfolio.vercel.app/)
- **GitHub:** [https://github.com/aryansingh0777raghav](https://github.com/aryansingh0777raghav)
- **LinkedIn:** [https://www.linkedin.com/in/iamaryan07](https://www.linkedin.com/in/iamaryan07)
- **IMDb:** [https://www.imdb.com/name/nm18214429/](https://www.imdb.com/name/nm18214429/)
- **Instagram:** [https://www.instagram.com/iam_aryannnn07](https://www.instagram.com/iam_aryannnn07)
- **Email:** aryansingh979211@gmail.com

#### Flagship Works:
1. **ArKTest Beta** — High-throughput system performance & benchmarking suite
2. **ArCV** — Computer vision framework for real-time spatial analysis
3. **CarHari** — Autonomous vehicular telemetry & fleet intelligence
4. **VnishAr** — Privacy-focused cryptographic protocol & zero-trace sync
5. **CineOn Studio 7** — Independent cinema production house & creative technology lab

---

## 4. Technical Architecture

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript (Strict Mode)
- **Styling:** Tailwind CSS (Obsidian & Frost Monochrome Design System)
- **Icons:** Lucide React
- **Audio:** Web Audio API (zero external assets, 100% offline synthesis)
- **Storage:** Local-first IndexedDB / LocalStorage hybrid
- **PWA:** Web App Manifest + Service Worker caching

---

## 5. Development & Deployment

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build production bundle
npm run build

# Start production server
npm run start
```
