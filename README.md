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

### 🎥 Camera Guide Viewfinder
- Real WebRTC camera stream via `navigator.mediaDevices.getUserMedia`.
- Front / Back camera switching.
- Shutter countdown timer (0s, 3s, 5s, 10s) with zero-latency synthesized audio beeps via Web Audio API.
- Grid overlays: **Rule of Thirds**, **Golden Ratio**, **Center Crosshair**, or **None**.
- **Translucent Reference Pose Ghost Overlay:** Align your body in real-time with any selected pose, complete with an opacity slider and horizontal mirror flip.
- High-contrast monochrome capture filter.
- Shutter flash animation and device haptic vibration feedback.
- Photo preview modal with Retake, Download, Share, and "Get AI Pose Critique" shortcuts.

### 🧠 AI Photography Director (Optional BYOK)
- **Providers:** Groq (Llama 3.3 70B, Llama 3.1 8B, Llama 3.2 11B Vision), OpenAI (GPT-4o Mini, GPT-4o), Google Gemini (Gemini 1.5 Flash, Gemini 2.0 Flash), or Custom OpenAI-compatible endpoints.
- **Zero Telemetry:** API keys are stored in `localStorage` and never transmitted to any third-party server.
- **Smart Offline Engine:** Works offline even with no key provided, using expert photography heuristics.
- **Photo Vision Analysis:** Upload photographs for scoring, framing critique, lighting analysis, and body alignment feedback.

### 📁 Collections & Favorites
- Bookmark favorite poses with one tap.
- Create, rename, and manage custom collections (e.g. "Instagram DP", "Black Outfit", "Travel Photos", "Traditional Looks").
- Session viewing history.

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
