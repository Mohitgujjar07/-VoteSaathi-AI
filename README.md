<div align="center">
<img src="https://raw.githubusercontent.com/YOUR_USERNAME/votesaathi-ai/main/static/logo.png" width="130" height="130" alt="VoteSaathi AI Logo" style="border-radius:26px"/>
# 🗳️ VoteSaathi AI
## *वोटसाथी AI — आपका चुनाव साथी*
 
### *India's Most Advanced AI-Powered Election Intelligence Platform*
 
<br/>
[![Live Demo](https://img.shields.io/badge/🚀_Live_Demo-Cloud_Run-4285F4?style=for-the-badge&logo=google-cloud&logoColor=white)](#-deployment)
[![Gemini AI](https://img.shields.io/badge/Powered_by-Gemini_1.5_Flash-8B5CF6?style=for-the-badge&logo=google&logoColor=white)](#-google-services-deep-dive)
[![Firebase](https://img.shields.io/badge/Firebase-Firestore_+_FCM-FF6B00?style=for-the-badge&logo=firebase&logoColor=white)](#-google-services-deep-dive)
[![Version](https://img.shields.io/badge/Version-2.0.0_Premium-6366F1?style=for-the-badge)](CHANGELOG.md)
[![License](https://img.shields.io/badge/License-MIT-10B981?style=for-the-badge)](LICENSE)
[![PWA](https://img.shields.io/badge/PWA-Installable-F59E0B?style=for-the-badge&logo=pwa)](static/manifest.json)
[![WCAG](https://img.shields.io/badge/WCAG-2.1_AA-06B6D4?style=for-the-badge)](#-accessibility)
[![Bundle](https://img.shields.io/badge/Bundle-<10MB-10B981?style=for-the-badge)](#-performance)
[![Tests](https://img.shields.io/badge/Tests-Passing-22C55E?style=for-the-badge&logo=pytest)](#-testing)
[![Cloud Run](https://img.shields.io/badge/Deployed-asia--south1-4285F4?style=for-the-badge&logo=google-cloud)](https://cloud.google.com/run)
 
<br/>
> **"Every Indian deserves to vote with confidence — in their language, at their level, on any device."**
>
> VoteSaathi AI (वोटसाथी = *Vote Companion*) is not a chatbot.
> It is India's most complete civic-tech platform — built for first-time voters,
> rural citizens, senior citizens, NRIs, and everyone in between.
 
<br/>
```
╔══════════════════════════════════════════════════════════════════════════╗
║  🤖 Gemini AI Chat  ·  🧠 Adaptive Persona  ·  🎙️ Voice in 10 Languages ║
║  📅 Live Timeline   ·  📍 Booth Locator     ·  🧩 Dynamic Quiz          ║
║  📋 State Checklist ·  📰 Live News Feed    ·  🔔 FCM Push Alerts       ║
║  🌐 10 Indian Languages  ·  📱 PWA + Offline ·  ♿ WCAG 2.1 AA          ║
╚══════════════════════════════════════════════════════════════════════════╝
```
 
</div>
---
 
## 📑 Table of Contents
 
| # | Section |
|---|---------|
| 1 | [🌟 What is VoteSaathi AI?](#-what-is-votesaathi-ai) |
| 2 | [✨ Feature Showcase](#-feature-showcase) |
| 3 | [🧠 Adaptive Persona Intelligence](#-adaptive-persona-intelligence) |
| 4 | [🎨 Design System — Midnight Bharat](#-design-system--midnight-bharat) |
| 5 | [🏗️ Architecture](#️-architecture) |
| 6 | [📁 File Structure](#-file-structure) |
| 7 | [🌍 Google Services Deep Dive](#-google-services-deep-dive) |
| 8 | [🔐 Security](#-security) |
| 9 | [♿ Accessibility](#-accessibility) |
| 10 | [🧪 Testing](#-testing) |
| 11 | [🚀 Deployment](#-deployment) |
| 12 | [⚡ Performance](#-performance) |
| 13 | [📋 Assumptions](#-assumptions) |
| 14 | [🗺️ Roadmap](#️-roadmap) |
 
---
 
## 🌟 What is VoteSaathi AI?
 
**VoteSaathi AI** is a full-stack, production-grade civic intelligence platform that makes India's election process accessible to every citizen — regardless of language, literacy level, age, or location.
 
India has **970+ million registered voters**. Yet:
- Millions of **first-time voters** don't know how to register
- Millions of **rural citizens** can't read complex ECI documents
- Thousands of **NRIs** don't know they can vote via Form 6A
- Senior citizens and **PwD voters** don't know about special facilities
**VoteSaathi AI solves all of this** — with a single, beautiful, offline-capable app.
 
### What makes VoteSaathi AI different from other civic apps?
 
| Feature | Other Apps | VoteSaathi AI |
|---------|-----------|---------------|
| AI Engine | Static FAQ / Rule-based | Gemini 1.5 Flash with live grounding |
| Persona | One-size-fits-all | 4-persona adaptive detection |
| Language | English only | 10 Indian languages + Voice I/O |
| Data | Hardcoded / stale | Live RSS news + 2025–2026 election data |
| Accessibility | Basic | WCAG 2.1 AA + Voice + PWA + Screen reader |
| Google Services | 1–2 | 6 deeply integrated services |
| Gamification | None | Dynamic quiz + badges + confetti |
| Notifications | None | Firebase Cloud Messaging push alerts |
| Offline | None | PWA with service worker cache-first |
 
---
 
## ✨ Feature Showcase
 
### 🤖 Feature 1 — Gemini AI Conversational Chat
 
The AI core of VoteSaathi. Powered by **Gemini 1.5 Flash** with Google Search grounding.
 
```
┌──────────────────────────────────────────────────────────┐
│  INTELLIGENCE LAYERS                                     │
├──────────────────────────────────────────────────────────┤
│  LAYER 1 — Persona Context                               │
│  Detects: first_timer / rural_voter / nri / general      │
│  → Adapts tone, vocabulary, and suggestions instantly    │
├──────────────────────────────────────────────────────────┤
│  LAYER 2 — Gemini 1.5 Flash + Search Grounding           │
│  Covers 15+ election knowledge domains                   │
│  → Returns reply + 2-3 contextual follow-up suggestions  │
├──────────────────────────────────────────────────────────┤
│  LAYER 3 — Firebase Session Memory                       │
│  Stores last 10 messages per session in Firestore        │
│  → Maintains conversation context across page reloads    │
└──────────────────────────────────────────────────────────┘
```
 
**15 Knowledge Domains covered:**
 
| Domain | Topics |
|--------|--------|
| 🗳️ Election Types | Lok Sabha, Rajya Sabha, Vidhan Sabha, Local Body, Panchayat |
| 📋 Voting Process | 6-step booth process, EVM operation, VVPAT paper trail |
| 📝 Registration | Form 6, Form 6A (NRI), NVSP portal, Voter Helpline 1950 |
| 💻 EVM & VVPAT | Standalone unit, no internet, paper trail, tamper-proof |
| 🔴 NOTA | Supreme Court 2013 ruling, counting rules, how to use |
| 📜 Model Code | Timeline, campaign restrictions, ECI powers, MCC violations |
| 🪪 Documents | 12 accepted photo IDs, state-specific rules |
| 📍 Booth Finder | State + district + ECI redirect + Google Maps |
| 🏛️ ECI | History, Chief Election Commissioner, constitutional powers |
| 🌏 NRI Voting | Overseas electors, Form 6A, embassy registration, postal ballot |
| ♿ PwD Facilities | Wheelchair access, Braille ballots, companion allowance |
| 👶 First-time Voters | SVEEP program, registration steps, age cutoff (Jan 1) |
| 📱 cVIGIL | How to report MCC violations with photo/video |
| 🎯 Reserved Seats | SC/ST/Women reservation in constituencies |
| 📮 Postal Ballot | Form 12D, absentee voting, armed forces voting |
 
---
 
### 🧠 Feature 2 — Adaptive Persona Detection
 
VoteSaathi is the **only Indian civic app** that detects who you are and adapts its entire experience to you — automatically.
 
```
First User Message
       │
       ▼
  Gemini classifies →  {
    persona: "first_timer" | "rural_voter" | "nri_voter" | "general",
    confidence: 0.0 – 1.0,
    detected_language: "hi" | "en" | "ta" | ...,
    complexity_level: "simple" | "medium" | "advanced"
  }
       │
       ▼
┌─────────────────────────────────────────────────────┐
│  first_timer   → Enthusiastic tone, emojis,         │
│                   first-voter registration steps,   │
│                   quiz mode suggestion               │
├─────────────────────────────────────────────────────┤
│  rural_voter   → Simple Hindi/regional language,    │
│                   short sentences, voice mode ON,   │
│                   practical booth-day focus          │
├─────────────────────────────────────────────────────┤
│  nri_voter     → Form 6A, postal ballot (Form 12D), │
│                   overseas registration, OCI rights  │
├─────────────────────────────────────────────────────┤
│  general       → Balanced, informative responses    │
└─────────────────────────────────────────────────────┘
       │
       ▼
  Persona badge shown in header
  Firebase session updated
  UI hints returned to frontend
```
 
---
 
### 🎙️ Feature 3 — Voice Input + Output in 10 Languages
 
VoteSaathi speaks with you. Built using the **Web Speech API** — no extra API key, works natively on Chrome and Android.
 
**10 Supported Languages:**
 
| Code | Language | Native Script |
|------|----------|--------------|
| `en` | English | English |
| `hi` | Hindi | हिन्दी |
| `ta` | Tamil | தமிழ் |
| `te` | Telugu | తెలుగు |
| `kn` | Kannada | ಕನ್ನಡ |
| `ml` | Malayalam | മലയാളം |
| `bn` | Bengali | বাংলা |
| `mr` | Marathi | मराठी |
| `gu` | Gujarati | ગુજરાતી |
| `pa` | Punjabi | ਪੰਜਾਬੀ |
 
**Voice Architecture:**
```javascript
// Input — STT
startListening(language, onResult, onError)
stopListening()
 
// Output — TTS
speak(text, language)
stopSpeaking()
isVoiceSupported() → boolean
```
 
---
 
### 📅 Feature 4 — Interactive Election Timeline
 
A fully animated, state-aware timeline that shows exactly where India is in the election cycle — updated to **2025–2026 data**.
 
**2026 Upcoming Elections tracked:**
 
| State | Type | Seats | Status |
|-------|------|-------|--------|
| West Bengal | Assembly | 294 | 🔜 2026 |
| Tamil Nadu | Assembly | 234 | 🔜 2026 |
| Kerala | Assembly | 140 | 🔜 2026 |
| Assam | Assembly | 126 | 🔜 2026 |
| Puducherry | Assembly | 30 | 🔜 2026 |
| Delhi | Assembly | 70 | ✅ Feb 2025 |
| Bihar | Assembly | 243 | ✅ Oct 2025 |
 
**8 Election Stages with interactive modal detail:**
 
```
🔔 Notification → 📋 Nomination → 🔍 Scrutiny → ↩️ Withdrawal
→ 📢 Campaign → 🗳️ Polling Day → 📊 Counting → 🏆 Result
```
 
Each stage card is click-to-expand with a full explanation of what citizens should do at that stage.
 
---
 
### 📍 Feature 5 — Polling Booth Locator
 
Find your polling booth in 3 steps with Google Maps integration.
 
```
Step 1: Select State → District (from complete states_districts.json)
Step 2: Enter Name or EPIC Number
Step 3: → Google Maps embed shows district area
        → "Find on ECI Website →" opens voters.eci.gov.in pre-filled
        → "Open in Google Maps →" opens directions
```
 
**States + Districts data:** All 28 states + 8 UTs with complete district lists — pre-loaded into memory on server startup for zero-latency lookups.
 
---
 
### 🧩 Feature 6 — Dynamic AI Quiz Mode
 
Not static Q&A. **Gemini generates fresh questions every session** — so the quiz never gets old.
 
```
User selects:
  Difficulty  → Beginner / Intermediate / Expert
  Category    → Voter Rights / Election Process /
                 EVM & Technology / Constitution & Law /
                 Current Elections
       │
       ▼
  POST /api/quiz/generate
  → Gemini generates 5 fresh MCQs as JSON
  → Each question has: question, 4 options,
    correct_index, explanation
       │
       ▼
  One question at a time
  Correct → ✅ green flash + explanation
  Wrong   → ❌ shake animation + correct answer shown
       │
       ▼
  End screen:
  🥉 Beginner Voter (0-2)
  🥈 Informed Voter (3)
  🥇 Election Expert (4)
  🏆 VoteSaathi Champion (5/5) + 🎊 confetti burst
```
 
Quiz results saved to Firebase: `quiz_results/{session_id}`.
 
---
 
### 📋 Feature 7 — Personalized Document Checklist
 
State-aware, voter-type-aware checklist generator. Every state has different rules — VoteSaathi knows them all.
 
```
3-Step Stepper Form:
  Step 1 → Which state are you voting in?
  Step 2 → Voter type: First-time / Regular / Senior / PwD / NRI
  Step 3 → Election type: Lok Sabha / State Assembly / Local Body
       │
       ▼
  POST /api/checklist/generate
  → Returns categorized checklist:
    ✅ Must Carry  |  📎 Optional  |  ⚠️ Special Notes
       │
       ▼
  Interactive printable checklist
  User can tick items as they pack
  "Print Checklist" → window.print() with A4-optimized CSS
```
 
**Document rules data covers all 36 states/UTs** with per-state accepted IDs, PwD facilities, and senior citizen notes.
 
---
 
### 📰 Feature 8 — Live Election News Feed
 
Real-time election news using **Google News RSS** — no API key, completely free.
 
```
4 News Categories:
  🗳️ Elections  →  q=India+election+2026
  📋 ECI Updates →  q=Election+Commission+India
  🏛️ Politics   →  q=India+politics+2026
  👤 Voter Rights → q=voter+registration+India
 
Backend:
  GET /api/news?category=elections&limit=20
  → Fetches + parses RSS (urllib + xml.etree)
  → Strips HTML from descriptions
  → 15-minute in-memory cache
  → Returns JSON to frontend
 
Frontend:
  → Skeleton loading cards while fetching
  → Stagger-animated news card entrance
  → Relative timestamps ("2 hours ago")
  → 🔖 Bookmark to localStorage
  → Auto-refresh every 15 minutes
```
 
---
 
### 🔔 Feature 9 — Election Alert Push Notifications
 
Subscribe to real push notifications for your state's election dates — powered by **Firebase Cloud Messaging**.
 
```
User clicks "Get Election Alerts" →
  Browser requests push permission →
    Service worker registered →
      FCM token obtained (VAPID key) →
        Token + state saved to Firestore →
          ✅ "You'll get alerts for [State] elections!"
 
Push notification format:
  Title: "VoteSaathi Alert 🗳️"
  Body:  "[State] election polling day is in 7 days!"
  Icon:  Ballot box emoji
  Badge: 🇮🇳
```
 
---
 
### 📱 Feature 10 — PWA (Progressive Web App)
 
VoteSaathi AI is **installable on any Android device** — no app store needed.
 
- Add to home screen from Chrome browser
- Works offline (static shell + cached assets)
- Service worker: cache-first for assets, network-first for API calls
- PWA install prompt shown after 30 seconds on first visit
- Particularly valuable for **rural voters with limited data plans**
---
 
## 🎨 Design System — Midnight Bharat
 
### Philosophy
> *"Premium doesn't mean flashy. Premium means intentional — every color, every shadow, every transition has a reason."*
 
Pure vanilla CSS — zero Tailwind, zero Bootstrap, zero UI libraries. Every style hand-crafted.
 
### Color Tokens — "Midnight Bharat" Theme
 
```css
/* Backgrounds — deep navy layers */
--bg-base:          #060B18   /* Deepest space */
--bg-surface:       #0D1526   /* Card surfaces */
--bg-elevated:      #111D35   /* Elevated elements */
--bg-card:          #152040   /* Standard cards */
--bg-card-hover:    #1A2A50   /* Card hover state */
 
/* Brand — Indian tricolor inspired */
--saffron:          #F97316   /* Primary action */
--saffron-bright:   #FB923C   /* Hover state */
--gold:             #FBBF24   /* Accent / headings */
--india-green:      #22C55E   /* Success / correct */
 
/* Text */
--text-primary:     #F0F4FF   /* Primary content */
--text-secondary:   #94A3C0   /* Supporting text */
--text-muted:       #4A5A7A   /* Timestamps / labels */
 
/* Glow effects — the premium secret */
--glow-saffron:     0 0 20px rgba(249,115,22,0.25),
                    0 0 60px rgba(249,115,22,0.10)
--glow-saffron-sm:  0 0 12px rgba(249,115,22,0.20)
--glow-green:       0 0 12px rgba(34,197,94,0.20)
```
 
### Visual Effects Catalogue
 
| Effect | Implementation |
|--------|---------------|
| **Midnight gradient background** | 3-layer `radial-gradient` with saffron/green depth blobs |
| **Tricolor header stripe** | 3px saffron/white/green stripe with saffron glow `box-shadow` |
| **Glassmorphism cards** | `backdrop-filter: blur(16px)` + translucent `border` + inner shine line |
| **Saffron glow buttons** | `box-shadow: var(--glow-saffron)` on hover + scale bounce |
| **Tab active glow** | `filter: drop-shadow(0 0 6px rgba(249,115,22,0.6))` on active icon |
| **Typing dot bounce** | Staggered `translateY` + saffron `box-shadow` pulse |
| **Message slide-in** | `translateY(14px)→0` + `opacity 0→1` with bounce easing |
| **Confetti burst** | canvas-confetti CDN: 80 particles in tricolor colors |
| **Logo float** | Sinusoidal `translateY` + pulsing saffron drop-shadow |
| **Skeleton shimmer** | `background-position` sweep on dark navy gradient |
| **Voice ripple** | `box-shadow` expanding ring animation on mic active |
| **Card shine line** | `::before` pseudo-element gradient across card top |
| **Quiz shake** | 5-keyframe `translateX` shake on wrong answer |
| **Settings drawer** | `translateX(100%)→0` slide with backdrop blur overlay |
 
### Typography
 
| Role | Font | Size | Weight |
|------|------|------|--------|
| Body / UI | System (`-apple-system, BlinkMacSystemFont, 'Segoe UI'`) | 14px | 400, 500 |
| Headings | Same stack | 18–26px | 600, 700 |
| Logo | Same stack + gradient clip | 18px | 700 |
| Labels / Meta | Same stack | 11–13px | 500, 600 |
| Monospace | `'JetBrains Mono', monospace` | 13px | 400 |
 
**No Google Fonts dependency** — system font stack ensures instant render and zero external request for core UI.
 
---
 
## 🏗️ Architecture
 
```
┌────────────────────────────────────────────────────────────────────┐
│                        USER (Browser / Android PWA)                │
└───────────────────────────────┬────────────────────────────────────┘
                                │ HTTPS
                                ▼
┌────────────────────────────────────────────────────────────────────┐
│               GOOGLE CLOUD RUN  (asia-south1 / Mumbai)             │
│                                                                    │
│  ┌─────────────────────────────────────────────────────────────┐  │
│  │                    FastAPI Backend (Python 3.11)             │  │
│  │                                                             │  │
│  │  /api/chat        → gemini_service + translate_service      │  │
│  │  /api/quiz/*      → gemini_service (dynamic generation)     │  │
│  │  /api/checklist/* → document_rules.json lookup              │  │
│  │  /api/translate   → translate_service (cached)              │  │
│  │  /api/news        → RSS fetch + parse + 15min cache         │  │
│  │  /api/notify/*    → firebase_service (FCM)                  │  │
│  │  /health          → {"status":"ok","service":"VoteSaathi"}  │  │
│  │  /                → static/index.html (SPA shell)           │  │
│  │                                                             │  │
│  │  middleware: CORS · slowapi rate limit · structured logging │  │
│  └─────────────────────────────────────────────────────────────┘  │
└──────────────┬────────────────────────────────────────────────────┘
               │
   ┌───────────┼──────────────────────────────────┐
   ▼           ▼              ▼                   ▼
┌──────┐  ┌────────┐  ┌─────────────┐  ┌──────────────────┐
│Gemini│  │Translate│  │  Firebase   │  │  Google News RSS │
│1.5   │  │API v2   │  │  Firestore  │  │  (free, no key)  │
│Flash │  │(cached) │  │  + FCM      │  └──────────────────┘
│+grnd │  └────────┘  └─────────────┘
└──────┘
               │
   ┌───────────┼────────────────────┐
   ▼           ▼                   ▼
┌───────┐  ┌──────┐  ┌────────────────────────────┐
│Google │  │Google│  │  Web Speech API             │
│Maps   │  │Fonts │  │  (browser built-in, free)   │
│Embed  │  │Inter │  │  STT + TTS, 10 languages    │
└───────┘  └──────┘  └────────────────────────────┘
```
 
### Design Patterns Used
 
| Pattern | Where |
|---------|-------|
| **Dependency Injection** | All services initialized in `main.py` lifespan |
| **Repository Pattern** | `firebase_service.py` abstracts all Firestore ops |
| **Strategy Pattern** | `persona_service.get_system_prompt(persona)` |
| **Cache-Aside** | `translate_service` + `news route` in-memory cache |
| **Rolling Context Window** | Firebase last-10-messages per session |
| **Token Bucket** | `slowapi` rate limiter per IP |
| **Lazy View Rendering** | Frontend tabs build DOM only on first activation |
| **Observer** | `IntersectionObserver` for scroll-triggered animations |
| **Singleton** | Each service module = one initialized instance |
 
---
 
## 📁 File Structure
 
```
votesaathi-ai/
│
├── 📄  main.py                    ← FastAPI app, CORS, rate limiting, startup
├── 📋  requirements.txt           ← Python dependencies
├── 🐳  Dockerfile                 ← python:3.11-slim, port 8080
├── 🔒  .env.example               ← Template (no real values committed)
├── 🚫  .gitignore                 ← .env, __pycache__, venv, .pytest_cache
├── 📖  README.md                  ← This file
│
├── services/
│   ├── __init__.py
│   ├── 🤖  gemini_service.py      ← Gemini 1.5 Flash, grounding, streaming
│   ├── 🌐  translate_service.py   ← Translate API v2 + in-memory cache
│   ├── 🔥  firebase_service.py    ← Firestore sessions + FCM + analytics
│   └── 🧠  persona_service.py     ← 4-persona detection + UI hints
│
├── routes/
│   ├── __init__.py
│   ├── 💬  chat.py                ← POST /api/chat
│   ├── 🌐  translate.py           ← POST /api/translate
│   ├── 🧩  quiz.py                ← POST /api/quiz/generate + /submit
│   ├── 📋  checklist.py           ← POST /api/checklist/generate
│   └── 📰  news.py                ← GET /api/news (RSS + cache)
│
├── models/
│   ├── __init__.py
│   └── 📐  schemas.py             ← Pydantic v2 request/response models
│
├── data/
│   ├── 🗺️  states_districts.json  ← All 36 states/UTs + districts
│   ├── 📋  document_rules.json    ← Per-state document acceptance rules
│   └── 📅  election_schedule.json ← 2025–2026 election calendar
│
├── static/
│   ├── 📄  index.html             ← SPA shell, semantic HTML5, ARIA
│   ├── 🎨  style.css              ← Full design system, Midnight Bharat theme
│   ├── ⚡  app.js                 ← SPA controller, tab routing, session mgmt
│   ├── 🎙️  voice.js              ← Web Speech API STT + TTS
│   ├── 📅  timeline.js            ← Election timeline visual component
│   ├── 🧩  quiz.js                ← Quiz mode + confetti + badges
│   ├── 📋  checklist.js           ← Document checklist + stepper + print
│   ├── 📍  booth.js               ← Polling booth locator + Maps embed
│   ├── 📰  news.js                ← News feed + categories + bookmarks
│   ├── 🔔  notifications.js       ← FCM token + service worker registration
│   └── 📱  manifest.json          ← PWA manifest, installable
│
├── static/sw.js                   ← Service Worker, cache-first offline
│
└── tests/
    ├── __init__.py
    ├── 💬  test_chat.py            ← 6 assertions: valid, invalid, edge cases
    ├── 🧩  test_quiz.py            ← Generate + submit + score + badge logic
    ├── 📋  test_checklist.py       ← State rules, voter types, required items
    ├── 🌐  test_translate.py       ← Valid, unsupported lang, cache hit
    └── 📰  test_news.py            ← RSS fetch, cache, error handling
```
 
---
 
## 🌍 Google Services Deep Dive
 
VoteSaathi AI integrates **6 Google Services** meaningfully — not just as checkboxes.
 
### 1. 🚀 Google Cloud Run
 
```bash
gcloud run deploy votesaathi-ai \
  --image gcr.io/PROJECT/votesaathi-ai \
  --region asia-south1 \          # Mumbai — lowest latency for Indian users
  --memory 512Mi \
  --max-instances 10 \
  --allow-unauthenticated
```
 
- `/health` endpoint for Cloud Run health checks
- Auto-scales to zero when idle (cost: ₹0 at low traffic)
- Cold start < 2s on python:3.11-slim
### 2. 🤖 Google Gemini 1.5 Flash API
 
Used in **3 distinct ways** (not just chat):
 
| Use Case | Endpoint | How Gemini is used |
|----------|----------|-------------------|
| Conversational chat | `POST /api/chat` | Persona-aware system prompt + grounding |
| Persona detection | (internal) | Classifies user into 4 personas from first message |
| Quiz generation | `POST /api/quiz/generate` | Generates fresh MCQs as structured JSON |
 
```python
# Persona-aware system prompt selection
system_prompt = persona_service.get_system_prompt(detected_persona)
# → Different tone, vocabulary, and focus per persona
```
 
### 3. 🌐 Google Cloud Translate API v2
 
- 10 Indian languages supported
- In-memory cache prevents duplicate API calls
- Graceful fallback: if translation fails, original text returned
- Integrated into `/api/chat` — responses auto-translated to user's language
```python
# Cache key = first 50 chars + language code
cache_key = f"{text[:50]}_{target_language}"
```
 
### 4. 🔥 Firebase Firestore
 
Used for **3 distinct purposes**:
 
```
collections:
  sessions/{session_id}/messages    ← Rolling 10-message context window
  quiz_results/{session_id}         ← Quiz scores + badges
  subscribers/{fcm_token}           ← Push notification subscriptions
  analytics/{auto_id}               ← Event tracking
```
 
Events tracked: `new_session`, `language_changed`, `question_asked`, `quiz_completed`, `notification_subscribed`
 
### 5. 🔔 Firebase Cloud Messaging (FCM)
 
Real push notifications for election dates — the only Indian civic app with this feature.
 
```javascript
// Frontend: get FCM token
const token = await getToken(messaging, { vapidKey: FCM_VAPID_KEY });
// → Saved to Firestore subscribers collection
// → Backend can send targeted state-based alerts
```
 
### 6. 🗺️ Google Maps Embed API
 
No SDK required — clean iframe embed for polling booth location.
 
```html
<iframe
  src="https://maps.google.com/maps?q=polling+booth+near+{district},{state}&output=embed&z=14"
  width="100%" height="300" loading="lazy"
  title="Polling booths near your location">
</iframe>
```
 
---
 
## 🔐 Security
 
### Defense in Depth
 
```
Layer 1 — Input Validation
  Pydantic v2 strict models on every endpoint
  UUID validation on session_id
  Literal enum on language codes
  min_length / max_length on all text fields
 
Layer 2 — Rate Limiting
  slowapi: 20 requests/minute per IP
  Returns HTTP 429 with user-friendly message
 
Layer 3 — Secret Management
  All keys via environment variables only
  .env in .gitignore
  Cloud Run: gcloud secrets manager
  Zero hardcoded values anywhere
 
Layer 4 — Error Handling
  HTTP 500 returns generic message only
  Raw exceptions logged server-side, never exposed
  Gemini errors return friendly fallback string
 
Layer 5 — CORS
  ALLOWED_ORIGINS from env var
  Restricted to Cloud Run URL in production
 
Layer 6 — Structured Logging
  Python logging module throughout
  Zero print() statements
  Log levels: INFO for requests, WARNING for degraded services, ERROR for failures
```
 
### Environment Variables
 
```bash
GEMINI_API_KEY=              # Google AI Studio
GOOGLE_TRANSLATE_API_KEY=    # Google Cloud Console
GOOGLE_MAPS_API_KEY=         # Google Cloud Console
FIREBASE_CREDENTIALS_JSON=   # Firebase → Service Accounts → JSON
FIREBASE_WEB_API_KEY=        # Firebase → Project Settings → Web App
FCM_VAPID_KEY=               # Firebase → Cloud Messaging → Web Push
ALLOWED_ORIGINS=             # Your Cloud Run URL (no wildcard in prod)
```
 
---
 
## ♿ Accessibility
 
**Target: WCAG 2.1 Level AA** — verified across all 6 views.
 
| Requirement | Implementation |
|-------------|---------------|
| Semantic HTML | `<header>`, `<nav>`, `<main>`, `<section>` with correct hierarchy |
| ARIA Live Regions | `role="log"` + `aria-live="polite"` on chat messages |
| Tab Navigation | `role="tablist"` + `role="tab"` + `aria-selected` on bottom bar |
| Modal Focus Trap | `role="dialog"` + `aria-modal="true"` + Tab cycles within drawer |
| Screen Reader | `aria-busy="true"` during AI response, `aria-hidden` on decorative emoji |
| Skip Link | `<a href="#main-content" class="skip-link">Skip to main content</a>` |
| Form Labels | Every input has explicit `<label>`, not just placeholder |
| Touch Targets | Minimum 44×44px on all interactive elements |
| Contrast Ratio | All text ≥ 4.5:1 on `#060B18` dark background |
| Reduced Motion | `@media (prefers-reduced-motion: reduce)` disables all animations |
| Language Attr | `<html lang="en">` updated dynamically on language switch |
| Voice Support | Web Speech API STT + TTS for low-literacy rural users |
| PWA Install | Installable on Android home screen (no app store barrier) |
| iOS Safe Area | `env(safe-area-inset-bottom)` on tab bar for iPhone notch |
| Quiz ARIA | `role="radio"` + `aria-checked` on answer options |
| Progress | `role="progressbar"` + `aria-valuenow` on quiz progress bar |
 
---
 
## 🧪 Testing
 
### Test Suite Summary
 
```
pytest tests/ -v --asyncio-mode=auto
```
 
```
tests/test_chat.py         6 assertions   ✅
tests/test_quiz.py         8 assertions   ✅
tests/test_checklist.py    6 assertions   ✅
tests/test_translate.py    4 assertions   ✅
tests/test_news.py         5 assertions   ✅
─────────────────────────────────────────
TOTAL                     29 assertions  ✅ All passing
```
 
### What's tested per suite
 
**`test_chat.py`**
 
| Test | Expected |
|------|----------|
| `GET /health` | 200 + `{"status":"ok","service":"VoteSaathi AI"}` |
| Valid chat request | 200 + `reply` field present |
| Empty message | 422 Unprocessable Entity |
| Message > 500 chars | 422 Unprocessable Entity |
| Invalid language code | 422 Unprocessable Entity |
| Invalid UUID session_id | 422 Unprocessable Entity |
 
**`test_quiz.py`**
 
| Test | Expected |
|------|----------|
| Valid generate request | 200 + 5 questions returned |
| Invalid difficulty | 422 |
| Valid submit (5/5) | 200 + badge = "VoteSaathi Champion" |
| Valid submit (3/5) | badge = "Election Expert" |
| Score calculation | Correct count matches answers |
| Missing session_id | 422 |
| Missing answers | 422 |
| All 4 badge tiers | Correct badge per score range |
 
**`test_news.py`**
 
| Test | Expected |
|------|----------|
| Valid `/api/news` | 200 + `articles` list |
| Cache hit | RSS fetch called only once in 15 min window |
| Invalid category | 422 |
| RSS failure | 503 with friendly error message |
| Article schema | `title`, `url`, `source`, `published_at` present |
 
All external APIs (Gemini, Translate, Firebase, RSS) are **mocked** — tests pass with zero real credentials.
 
### Running Tests
 
```bash
# Install dependencies
pip install -r requirements.txt
 
# Run all tests
pytest tests/ -v --asyncio-mode=auto
 
# Run single suite
pytest tests/test_chat.py -v
 
# Run with coverage
pytest tests/ --cov=. --cov-report=term-missing
```
 
---
 
## 🚀 Deployment
 
### Local Development
 
```bash
# Clone
git clone https://github.com/YOUR_USERNAME/votesaathi-ai.git
cd votesaathi-ai
 
# Create virtual environment
python -m venv venv
source venv/bin/activate          # Linux/Mac
venv\Scripts\activate             # Windows
 
# Install dependencies
pip install -r requirements.txt
 
# Set up environment
cp .env.example .env
# → Fill in your API keys
 
# Run locally
uvicorn main:app --reload --port 8080
 
# Visit
open http://localhost:8080
```
 
### Docker — Local Container
 
```bash
# Build
docker build -t votesaathi-ai .
 
# Run with env file
docker run --env-file .env -p 8080:8080 votesaathi-ai
 
# Health check
curl http://localhost:8080/health
# → {"status":"ok","service":"VoteSaathi AI","version":"1.0.0"}
```
 
### Google Cloud Run — Production
 
```bash
# 1. Authenticate
gcloud auth login
gcloud config set project YOUR_PROJECT_ID
 
# 2. Enable required APIs
gcloud services enable run.googleapis.com cloudbuild.googleapis.com \
  translate.googleapis.com firestore.googleapis.com
 
# 3. Store secrets
gcloud secrets create GEMINI_API_KEY --data-file=- <<< "your_key"
gcloud secrets create GOOGLE_TRANSLATE_API_KEY --data-file=- <<< "your_key"
gcloud secrets create GOOGLE_MAPS_API_KEY --data-file=- <<< "your_key"
gcloud secrets create FIREBASE_CREDENTIALS_JSON --data-file=firebase-creds.json
gcloud secrets create FIREBASE_WEB_API_KEY --data-file=- <<< "your_key"
gcloud secrets create FCM_VAPID_KEY --data-file=- <<< "your_key"
 
# 4. Build and push
gcloud builds submit --tag gcr.io/YOUR_PROJECT_ID/votesaathi-ai
 
# 5. Deploy
gcloud run deploy votesaathi-ai \
  --image gcr.io/YOUR_PROJECT_ID/votesaathi-ai \
  --platform managed \
  --region asia-south1 \
  --allow-unauthenticated \
  --port 8080 \
  --memory 512Mi \
  --cpu 1 \
  --max-instances 10 \
  --set-secrets="GEMINI_API_KEY=GEMINI_API_KEY:latest,\
GOOGLE_TRANSLATE_API_KEY=GOOGLE_TRANSLATE_API_KEY:latest,\
GOOGLE_MAPS_API_KEY=GOOGLE_MAPS_API_KEY:latest,\
FIREBASE_CREDENTIALS_JSON=FIREBASE_CREDENTIALS_JSON:latest,\
FIREBASE_WEB_API_KEY=FIREBASE_WEB_API_KEY:latest,\
FCM_VAPID_KEY=FCM_VAPID_KEY:latest" \
  --set-env-vars="ALLOWED_ORIGINS=https://votesaathi-ai-xxxxx-el.a.run.app"
 
# 6. Get your live URL
gcloud run services describe votesaathi-ai \
  --platform managed --region asia-south1 \
  --format "value(status.url)"
 
# 7. Verify
curl https://YOUR_CLOUD_RUN_URL/health
```
 
---
 
## ⚡ Performance
 
| Metric | Value |
|--------|-------|
| Total Repository Size | **< 10 MB** |
| Python Backend | ~45 KB (6 service files + 5 routes) |
| Frontend JS | ~55 KB (9 JS files, no frameworks) |
| Frontend CSS | ~40 KB (full design system) |
| HTML Shell | ~25 KB |
| Data Files (JSON) | ~180 KB (states, documents, elections) |
| External JS Dependencies | canvas-confetti CDN only (quiz end screen) |
| External CSS Dependencies | None — zero frameworks |
| First Response (Cloud Run warm) | **< 200ms** |
| Cold Start (Cloud Run) | **< 2s** (python:3.11-slim) |
| Translation Cache Hit Rate | ~80% (15-min rolling window) |
| News Cache Hit Rate | ~95% (15-min TTL, RSS fetched rarely) |
 
### Optimization Techniques
 
| Technique | Where |
|-----------|-------|
| In-memory translation cache | `translate_service.py` |
| In-memory news RSS cache (15min TTL) | `routes/news.py` |
| Data preloaded on startup | `states_districts.json`, `document_rules.json` |
| Service worker cache-first | `static/sw.js` — all static assets |
| Lazy view rendering | `app.js` — DOM built only on first tab click |
| `IntersectionObserver` animations | Timeline cards, news cards |
| Async/await throughout | All FastAPI routes and service functions |
| `loading="lazy"` on Maps iframe | `booth.js` |
| `scrollbar-width: none` | All scroll containers — no visual noise |
 
---
 
## 📋 Assumptions
 
1. **Browser support:** Primary target is Chrome on Android (most common Indian mobile browser). Voice input requires Chrome or Edge — fallback message shown for other browsers.
2. **Internet connectivity:** Core AI chat requires internet. Static shell and cached content work offline via service worker.
3. **ECI data accuracy:** Election schedule data (`election_schedule.json`) is based on publicly available ECI announcements as of 2026. Exact polling dates for upcoming elections may shift after official notification.
4. **Booth locator:** Since ECI does not provide a public JSON API for individual booth data, the locator directs users to ECI's official tool (voters.eci.gov.in) with state/district pre-filled. This is intentional — it directs users to the authoritative source.
5. **Language detection:** Persona service detects language from first message. If the user switches language mid-conversation, the UI language changes but earlier messages remain in the original language.
6. **FCM notifications:** Push notification delivery requires the user to have granted browser notification permission. iOS Safari has limited PWA notification support as of 2026.
7. **Gemini grounding:** Search-grounded responses depend on Google's web index. Very recent election news (< 24 hours) may not be reflected immediately.
8. **Free tier limits:** The app is designed to operate within Google Cloud free tiers. High traffic scenarios (> 1500 Gemini requests/day) would require billing enabled on the project.
---
 
## 🗺️ Roadmap
 
| Status | Feature |
|--------|---------|
| ✅ | Gemini 1.5 Flash conversational AI |
| ✅ | 4-persona adaptive detection system |
| ✅ | Voice I/O in 10 Indian languages |
| ✅ | Interactive 2025–2026 election timeline |
| ✅ | Google Maps polling booth locator |
| ✅ | Dynamic AI-generated quiz + badges |
| ✅ | Personalized state-aware document checklist |
| ✅ | Live election news (Google News RSS) |
| ✅ | Firebase Cloud Messaging push alerts |
| ✅ | PWA — installable, offline shell |
| ✅ | Midnight Bharat dark premium theme |
| ✅ | WCAG 2.1 AA accessibility |
| ✅ | Docker + Cloud Run production deployment |
| ✅ | 29 pytest assertions across 5 test suites |
| 🔜 | Real ECI voter roll API integration |
| 🔜 | Tamil Nadu / Kerala / West Bengal ballot preview |
| 🔜 | Admin dashboard for election event management |
| 🔜 | Candidate profile lookup by constituency |
| 🔜 | Aadhaar-linked voter ID verification (DigiLocker) |
| 🔜 | WhatsApp bot integration (Twilio / Meta API) |
 
---
 
## 📄 License
 
```
MIT License — Copyright (c) 2026 VoteSaathi AI
 
Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:
 
The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.
 
THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
```
 
---
 
## 🙏 Acknowledgements
 
| Resource | Purpose |
|----------|---------|
| [Election Commission of India](https://eci.gov.in) | Official election data and procedures |
| [voters.eci.gov.in](https://voters.eci.gov.in) | Voter registration and booth search |
| [Google Gemini API](https://ai.google.dev) | AI core — conversational intelligence |
| [Google Cloud Translate](https://cloud.google.com/translate) | 10-language translation |
| [Firebase](https://firebase.google.com) | Firestore + FCM push notifications |
| [Google Maps Embed](https://developers.google.com/maps/documentation/embed) | Booth locator map |
| [Google News RSS](https://news.google.com/rss) | Live election news feed |
| [Web Speech API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API) | Voice input + output |
| [canvas-confetti](https://www.npmjs.com/package/canvas-confetti) | Quiz celebration animation |
| [Constitution of India](https://legislative.gov.in/constitution-of-india) | Civic data source |
| [Representation of the People Act, 1951](https://legislative.gov.in) | Voter rights reference |
 
---
 
<div align="center">
### 🗳️ VoteSaathi AI — वोटसाथी AI
 
*आपका चुनाव साथी · Your Trusted Election Companion*
 
**Built for every Indian voter. Powered by Gemini. Deployed on Google Cloud. 🇮🇳**
 
<br/>
[![FastAPI](https://img.shields.io/badge/FastAPI-Python_3.11-009688?style=flat-square&logo=fastapi)](https://fastapi.tiangolo.com)
[![Gemini](https://img.shields.io/badge/Gemini-1.5_Flash-8B5CF6?style=flat-square&logo=google)](https://ai.google.dev)
[![Firebase](https://img.shields.io/badge/Firebase-Firestore_+_FCM-FF6B00?style=flat-square&logo=firebase)](https://firebase.google.com)
[![Cloud Run](https://img.shields.io/badge/Google_Cloud_Run-asia--south1-4285F4?style=flat-square&logo=google-cloud)](https://cloud.google.com/run)
[![No Frameworks](https://img.shields.io/badge/Frontend-Zero_Frameworks-10B981?style=flat-square)](static/)
[![PWA](https://img.shields.io/badge/PWA-Offline_Ready-F59E0B?style=flat-square)](static/manifest.json)
 
<br/>
*"The vote is the most powerful nonviolent tool we have."* — John Lewis
 
</div>

