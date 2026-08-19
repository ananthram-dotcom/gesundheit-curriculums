# 📷 Gesundheit — High School Photography Curriculums & Darkroom Guides

[![React](https://img.shields.io/badge/React-18.3-blue.svg?logo=react)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-5.4-purple.svg?logo=vite)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC.svg?logo=tailwind-css)](https://tailwindcss.com/)
[![Express.js](https://img.shields.io/badge/Express-4.19-lightgrey.svg?logo=express)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-green.svg?logo=mongodb)](https://www.mongodb.com/)
[![Google Gemini AI](https://img.shields.io/badge/Gemini_AI-3.6_Flash-orange.svg?logo=google)](https://aistudio.google.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

> **Empowering the Next Generation of Visual Storytellers.**  
> Gesundheit creates affordable, structured, and hands-on high school photography curriculums, 35mm B&W darkroom guides, digital storytelling projects, and assessment rubrics for educators, high school art departments, and homeschool co-ops worldwide.

---

## 🌟 Key Features

### 📸 Nostalgic Analog Brand Aesthetics
- **Color Tokens**: Primary white canvas (`#FFFFFF`), dark charcoal typography (`#18181B`), warm sepia card containers (`#FAF7F2`), and darkroom red accents (`#C94A29`).
- **Typography & Details**: Classic Google Serif titles (*Playfair Display*), vintage film grain overlays, camera viewfinder corner brackets, sprocket hole film strip dividers (`<FilmStrip />`), and polaroid cards with tilt hover animations (`<PolaroidCard />`).

### 🛍️ Filterable Curriculum Catalog
1. **Beginner Photo 101: Visual Storytelling & Composition** ($49) — 185 Pages + 14 Google Slide Decks.
2. **Advanced Analog & Darkroom Chemistry Master Curriculum** ($69) — 210 Pages + OSHA Lab Safety Posters.
3. **Digital Storytelling & Photojournalism Guide** ($39) — 140 Pages + 5-shot documentary framework.
4. **AP 2-D Art & Design Photography Portfolio Kit** ($59) — 165 Pages + 15 Sustained Investigation topic frameworks & College Board rubrics.
5. **Complete High School Department Bundle** ($149) — Includes ALL 4 core curriculums + AP Art Prep + Unlimited Lifetime District Pass (No annual subscriptions!).

### 🤖 "Otto - The Darkroom AI Assistant"
- Built-in floating AI assistant widget powered by **Google Gemini AI (`@google/genai`)** with custom system instructions.
- Expert advice on exposure triangle camera settings (`f/2.8, 1/500s, ISO 400`), studio lighting setups (Rembrandt, Butterfly), B&W film chemistry processing (Kodak D-76 1:1, Stop Bath, Fixer), and daily classroom lesson starters.

### 📄 Interactive Modals & Procurement Tools
- **Interactive Sample Unit Viewer**: Preview actual lesson plans, darkroom chemistry guides, and rubrics with instant sample PDF generator.
- **School License Checkout Modal**: School Purchase Order (PO) and direct digital card licensing simulator.

### 🔍 Search Engine Optimization (SEO) & Compliance
- **Schema.org Structured Data**: JSON-LD scripts for `EducationalOrganization`, `Product`, `FAQPage`, and `ContactPage`.
- **Social Tags**: OpenGraph & Twitter Card dynamic metadata via `react-helmet-async`.
- **Server SEO Routes**: Dynamic `/sitemap.xml` and `/robots.txt`.
- **Educational Compliance**: Full COPPA, FERPA, and GDPR student data privacy policy.

---

## 🛠️ Full Stack Technology Architecture

```
Gesundheit Source/
├── client/                      # React 18 + Vite Frontend
│   ├── public/                  # Favicon, SVG Logo icon, Vercel config
│   ├── src/
│   │   ├── components/          # Navbar, Footer, OttoChatbot, FilmStrip, PolaroidCard, SamplePreviewModal, CheckoutModal
│   │   ├── pages/               # LandingPage, ShopPage, ContactPage, PrivacyPolicyPage
│   │   ├── data/                # Curriculum catalog, Educator team, Testimonials, FAQs
│   │   ├── index.css            # Tailwind CSS + custom film grain & viewfinder brackets
│   │   └── main.jsx
│   ├── tailwind.config.js
│   └── vite.config.js
└── server/                      # Node.js + Express REST API
    ├── models/                  # Mongoose schemas (Product, Contact)
    ├── routes/                  # API endpoints (/api/products, /api/contact, /api/chat, /sitemap.xml)
    ├── seed/                    # Seed data for curriculum catalog
    ├── .env.example             # Environment template
    └── index.js                 # Server entry point
```

---

## 🚀 Quick Start & Local Setup

### 1. Prerequisites
- Node.js (v18+)
- npm (v9+)

### 2. Installation

Clone the repository and install dependencies:

```bash
git clone https://github.com/YOUR_USERNAME/gesundheit-curriculums.git
cd gesundheit-curriculums

# Install Server Dependencies
cd server
npm install

# Install Client Dependencies
cd ../client
npm install
```

### 3. Environment Setup (Optional)

Create a `server/.env` file:

```env
PORT=5000
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.xxx.mongodb.net/gesundheit?retryWrites=true&w=majority
GEMINI_API_KEY=your_google_gemini_api_key_here
CLIENT_URL=http://localhost:5173
```

> *Note: If no API key or MongoDB URI is provided, the backend operates seamlessly with zero-config in-memory fallback stores and smart Otto AI logic!*

### 4. Running Locally

Start the backend and frontend development servers:

```bash
# Terminal 1: Express REST API (Port 5000)
cd server
npm run dev

# Terminal 2: Vite React Client (Port 5173)
cd client
npm run dev
```

Visit **`http://localhost:5173`** in your browser!

---

## 🌐 $0 Free Cloud Deployment (Vercel + Render + MongoDB Atlas)

Follow the comprehensive step-by-step instructions in [deployment_guide.md](deployment_guide.md):
- **MongoDB Atlas**: $0 M0 Shared Cluster for persistent contact logs and products.
- **Render**: $0 Node Web Service for Express backend API.
- **Vercel**: $0 Vite React Frontend hosting.

---

## 📄 License

Distributed under the MIT License. See [`LICENSE`](LICENSE) for more information.

---

<p center>Crafted with 🖤 for Visual Storytelling Educators worldwide.</p>
