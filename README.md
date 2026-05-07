# 🗳️ VoteSaathi AI  
### *वोटसाथी AI — Your Intelligent Election Companion for India 🇮🇳*

<div align="center">

<img src="https://raw.githubusercontent.com/YOUR_USERNAME/votesaathi-ai/main/static/logo.png" width="120" alt="VoteSaathi AI Logo"/>

<br/>

![FastAPI](https://img.shields.io/badge/FastAPI-Python_3.11-009688?style=for-the-badge&logo=fastapi)
![Gemini](https://img.shields.io/badge/Gemini-1.5_Flash-8B5CF6?style=for-the-badge&logo=google)
![Firebase](https://img.shields.io/badge/Firebase-Firestore_+_FCM-FF6B00?style=for-the-badge&logo=firebase)
![Cloud Run](https://img.shields.io/badge/Google_Cloud_Run-asia--south1-4285F4?style=for-the-badge&logo=google-cloud)
![PWA](https://img.shields.io/badge/PWA-Offline_Ready-F59E0B?style=for-the-badge&logo=pwa)
![WCAG](https://img.shields.io/badge/WCAG-2.1_AA-06B6D4?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-22C55E?style=for-the-badge)

<br/>

> **“Every Indian deserves to vote with confidence — in their own language, on any device, at any literacy level.”**

**VoteSaathi AI** is a production-grade civic-tech platform powered by **Google Gemini**, designed to simplify elections for every Indian citizen — from first-time voters and rural communities to NRIs, senior citizens, and PwD voters.

</div>

---

# 🌟 Why VoteSaathi AI?

India has **970+ million voters**, yet millions still struggle with:

- 🧾 Voter registration confusion  
- 🌐 Language barriers  
- 📍 Polling booth discovery  
- ♿ Accessibility limitations  
- 📋 Document requirements  
- 📰 Election misinformation  
- 📢 Understanding EVM/VVPAT systems  

VoteSaathi AI solves this using:

✅ AI-powered guidance  
✅ Voice support in 10 Indian languages  
✅ Personalized voter assistance  
✅ Real-time election updates  
✅ Offline-ready PWA architecture  
✅ Firebase push notifications  
✅ WCAG 2.1 accessibility support  

---

# ✨ Core Features

## 🤖 AI Election Assistant

Powered by **Gemini 1.5 Flash with grounding**, VoteSaathi AI delivers contextual election guidance in natural language.

### Supported Topics

| Category | Coverage |
|---|---|
| 🗳️ Elections | Lok Sabha, Rajya Sabha, Assembly, Panchayat |
| 📝 Registration | Form 6, Form 6A, NVSP, EPIC |
| 💻 EVM/VVPAT | Security, voting process, verification |
| 📜 Election Rules | MCC, NOTA, voter rights |
| ♿ Accessibility | PwD facilities, senior citizen support |
| 🌏 NRI Voting | Overseas registration and voting |
| 📱 cVIGIL | Reporting violations |
| 📍 Booth Search | Polling booth guidance |

---

## 🧠 Adaptive Persona Intelligence

VoteSaathi automatically detects the user type and adapts the UI, tone, and explanations.

| Persona | Experience |
|---|---|
| 👶 First-time Voter | Simplified onboarding and encouragement |
| 🌾 Rural Voter | Voice-first support with simpler language |
| 🌏 NRI Voter | Overseas voting and Form 6A guidance |
| 👤 General User | Balanced civic explanations |

### Detection Output

```json
{
  "persona": "first_timer",
  "language": "hi",
  "complexity": "simple",
  "confidence": 0.94
}
```

---

## 🎙️ Voice Support in 10 Indian Languages

Built using the **Web Speech API**.

### Supported Languages

| Language | Code |
|---|---|
| English | en |
| Hindi | hi |
| Kannada | kn |
| Tamil | ta |
| Telugu | te |
| Malayalam | ml |
| Bengali | bn |
| Marathi | mr |
| Gujarati | gu |
| Punjabi | pa |

### Features

- 🎤 Speech-to-Text  
- 🔊 Text-to-Speech  
- 📱 Mobile-first voice interaction  
- 🌐 Regional language support  

---

## 📅 Interactive Election Timeline

Track election stages in real time.

### Supported Stages

```text
Notification
↓
Nomination
↓
Scrutiny
↓
Withdrawal
↓
Campaign
↓
Polling Day
↓
Counting
↓
Results
```

### Elections Covered

- West Bengal Assembly 2026
- Tamil Nadu Assembly 2026
- Kerala Assembly 2026
- Assam Assembly 2026
- Bihar Assembly 2025
- Delhi Assembly 2025

---

## 📍 Polling Booth Locator

Find your booth using:

- State + District selection
- EPIC number guidance
- Google Maps integration
- ECI redirect support

### Features

✅ Google Maps Embed  
✅ ECI Website Redirect  
✅ District-aware suggestions  
✅ Mobile optimized  

---

## 🧩 Dynamic AI Quiz Mode

Gemini generates unique quiz questions dynamically.

### Quiz Categories

- Voter Rights
- Constitution
- EVM & Technology
- Election Process
- Current Elections

### Rewards System

| Score | Badge |
|---|---|
| 0–2 | 🥉 Beginner Voter |
| 3 | 🥈 Informed Voter |
| 4 | 🥇 Election Expert |
| 5 | 🏆 VoteSaathi Champion |

---

## 📋 Personalized Election Checklist

Generates voter-specific document checklists.

### Supports

- First-time voters
- Senior citizens
- PwD voters
- NRI voters

### Output Categories

- ✅ Required Documents
- 📎 Optional Documents
- ⚠️ Important Notes

---

## 📰 Live Election News Feed

Integrated with **Google News RSS**.

### Categories

- Elections
- Election Commission Updates
- Politics
- Voter Rights

### Features

✅ Bookmarking  
✅ Auto-refresh  
✅ Relative timestamps  
✅ RSS caching  

---

## 🔔 Firebase Push Notifications

Get election reminders directly on your device.

### Example Notification

```text
VoteSaathi Alert 🗳️

Tamil Nadu election polling begins in 7 days.
```

---

## 📱 Progressive Web App (PWA)

Install VoteSaathi AI directly from Chrome.

### PWA Features

- Offline support
- Add to home screen
- Cache-first strategy
- Fast mobile loading
- Android optimized

---

# 🎨 Design System — Midnight Bharat

A handcrafted premium dark UI inspired by India’s tricolor identity.

## Theme Colors

```css
--bg-base: #060B18;
--bg-surface: #0D1526;
--saffron: #F97316;
--india-green: #22C55E;
--gold: #FBBF24;
--text-primary: #F0F4FF;
```

## UI Effects

- ✨ Glassmorphism cards
- 🔥 Saffron glow buttons
- 🎊 Tricolor confetti animations
- 🎙️ Voice ripple effects
- 🌌 Animated radial backgrounds

---

# 🏗️ System Architecture

```text
Browser / Android PWA
        │
        ▼
Google Cloud Run
        │
        ▼
FastAPI Backend
        │
 ┌──────┼─────────────┐
 ▼      ▼             ▼
Gemini  Firebase   Translate API
 ▼
Google News RSS
 ▼
Google Maps
```

---

# ⚙️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Vanilla JS + CSS |
| Backend | FastAPI (Python 3.11) |
| AI | Gemini 1.5 Flash |
| Database | Firebase Firestore |
| Notifications | Firebase Cloud Messaging |
| Hosting | Google Cloud Run |
| Translation | Google Translate API |
| Maps | Google Maps Embed API |

---

# 📁 Project Structure

```bash
votesaathi-ai/
│
├── main.py
├── requirements.txt
├── Dockerfile
├── README.md
│
├── services/
├── routes/
├── models/
├── data/
├── static/
└── tests/
```

---

# 🌍 Google Services Integration

VoteSaathi deeply integrates multiple Google technologies:

| Service | Usage |
|---|---|
| Gemini API | AI chat + quiz generation |
| Cloud Run | Scalable deployment |
| Firebase | Firestore + FCM |
| Translate API | Multi-language support |
| Google Maps | Booth locator |
| Google News RSS | Live election updates |

---

# 🔐 Security Features

### Multi-Layer Protection

✅ Pydantic validation  
✅ Rate limiting  
✅ Environment-based secrets  
✅ Secure CORS configuration  
✅ Structured logging  
✅ Graceful error handling  

### Rate Limiting

```text
20 requests/minute per IP
```

---

# ♿ Accessibility (WCAG 2.1 AA)

VoteSaathi AI is designed for inclusivity.

### Accessibility Features

- Semantic HTML
- Screen reader support
- Keyboard navigation
- Voice interaction
- Reduced motion support
- High contrast UI
- Large touch targets
- ARIA labels and live regions

---

# 🧪 Testing

```bash
pytest tests/ -v --asyncio-mode=auto
```

### Coverage Includes

- Chat API
- Quiz API
- News feed
- Translation service
- Checklist generation

### Test Status

```text
29 Assertions Passing ✅
```

---

# 🚀 Deployment

## Local Development

```bash
git clone https://github.com/YOUR_USERNAME/votesaathi-ai.git

cd votesaathi-ai

python -m venv venv

# Windows
venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Run locally
uvicorn main:app --reload --port 8080
```

---

## Docker

```bash
docker build -t votesaathi-ai .

docker run --env-file .env -p 8080:8080 votesaathi-ai
```

---

## Google Cloud Run

```bash
gcloud run deploy votesaathi-ai \
  --region asia-south1 \
  --allow-unauthenticated
```

---

# ⚡ Performance

| Metric | Value |
|---|---|
| Repo Size | < 10MB |
| Cold Start | < 2s |
| Warm API Response | < 200ms |
| Frontend JS | ~55KB |
| CSS | ~40KB |
| Offline Support | ✅ |

---

# 🗺️ Roadmap

| Status | Feature |
|---|---|
| ✅ | Gemini AI Chat |
| ✅ | Voice Support |
| ✅ | PWA |
| ✅ | Firebase Push Alerts |
| ✅ | AI Quiz |
| 🔜 | Candidate Lookup |
| 🔜 | WhatsApp Integration |
| 🔜 | DigiLocker Verification |
| 🔜 | Admin Dashboard |
| 🔜 | Real-time ECI APIs |

---

# 📄 License

```text
MIT License © 2026 VoteSaathi AI
```

---

# 🙏 Acknowledgements

- Election Commission of India
- Google Gemini API
- Firebase
- Google Cloud
- Google Maps
- Google News RSS
- Web Speech API
- Constitution of India

---

<div align="center">

# 🗳️ VoteSaathi AI  
### *आपका चुनाव साथी · Your Trusted Election Companion*

**Built for every Indian voter. Powered by Gemini. Hosted on Google Cloud. 🇮🇳**

<br/>

*"The vote is the most powerful nonviolent tool we have."* — John Lewis

</div>
