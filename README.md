<div align="center">

STILL IN PRODUCTION BUGS AND FIXES SOLVE

<!-- 📸 PHOTO 1: Logo or banner (recommended size: 1200x400) -->
<img src="" alt="OmniSupport AI banner" width="100%" />

# OmniSupport AI

**A RAG-based, multi-tenant AI support chatbot for any business website, added with one line of code.**

[Live URL](https://omnisupportai.vercel.app) · [Demo Video](https://your-demo-video-link.com) · [Report a Bug](https://github.com/makankosappoh/YOUR-REPO-NAME/issues)

![Next.js](https://img.shields.io/badge/Next.js-black?logo=nextdotjs)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?logo=tailwindcss&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/Neon_PostgreSQL-4169E1?logo=postgresql&logoColor=white)
![Groq](https://img.shields.io/badge/Groq%20%2F%20OpenAI-LLM-orange)

</div>

---

## Table of Contents

- [Overview](#overview)
- [Demo](#demo)
- [Features](#features)
- [How It Works](#how-it-works)
- [Tech Stack](#tech-stack)
- [Screenshots](#screenshots)
- [Getting Started](#getting-started)
- [Deployment](#deployment)
- [Embedding the Widget](#embedding-the-widget)
- [Project Structure](#project-structure)
- [Roadmap](#roadmap)
- [Credits](#credits)
- [Author](#author)

---

## Overview

Many growing businesses cannot afford 24/7 customer support, and building a custom chatbot from scratch is expensive. **OmniSupport AI** lets a business turn its own website content into an AI support agent in minutes.

A business signs up, adds its website URLs, text or CSV files, and gets a chatbot that answers visitor questions using **only that business's own content**. If the bot cannot help, the conversation is escalated to a human on an admin dashboard.

---

## Demo

<!-- 📸 PHOTO 2 (or GIF): Short demo GIF of the chatbot answering a question -->
<p align="center">
  <img src="docs/screenshots/demo.gif" alt="OmniSupport demo" width="80%" />
</p>

- **Live URL:** [omnisupportai.vercel.app](https://omnisupportai.vercel.app)
- **Widget showcase:** [omnisupportai.vercel.app/test](https://omnisupportai.vercel.app/test), a dummy college website with the chatbot embedded
- **Demo Video:** [Watch here](https://your-demo-video-link.com)

### Demo Access

| Role | Email | Password |
|------|-------|----------|
| Demo user | `demo@example.com` | `your-demo-password` |

> Use a separate demo account. Do not put a real password here.

---

## Features

- **Knowledge base from your content:** crawl website URLs, paste raw text, or upload CSV files.
- **Grounded answers (RAG):** responses come from retrieved content, not from the model's guesses.
- **One-line embed:** add a single script tag to any website to show the chat widget.
- **Multi-tenant:** each business has its own knowledge base and data, kept separate.
- **Human escalation:** unresolved queries become tickets on an admin dashboard where a team member can take over live.
- **Secure authentication** with ScaleKit.
- **Clean, responsive UI** built with Tailwind CSS.

---

## How It Works

```mermaid
flowchart LR
    A[Business adds URLs / text / CSV] --> B[Crawl + parse content]
    B --> C[Split into chunks + store per tenant]
    D[Visitor asks a question in the widget] --> E[Retrieve relevant chunks]
    C --> E
    E --> F[LLM answers using only retrieved context]
    F --> G{Can the bot answer?}
    G -- Yes --> H[Reply shown in widget]
    G -- No --> I[Ticket created on admin dashboard]
    I --> J[Human takes over the chat live]
```

<!-- TODO: edit this diagram to match exactly how your project stores and retrieves chunks. -->

1. **Ingest:** content is collected from URLs (via ZenRows), text and CSV files.
2. **Index:** content is split into chunks and stored for each tenant.
3. **Retrieve:** for each question, the most relevant chunks are found.
4. **Generate:** the LLM (Groq / OpenAI) answers using only that context.
5. **Escalate:** if the question is out of scope, a human is brought in.

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | Next.js |
| Styling | Tailwind CSS |
| LLM | Groq / OpenAI API |
| Database | Neon (serverless PostgreSQL) |
| Authentication | ScaleKit |
| Web crawling | ZenRows |
| Architecture | Retrieval-Augmented Generation (RAG) |

---

## Screenshots

<!-- 📸 Replace each image below with your own screenshot. Keep files in docs/screenshots/ -->

### Landing Page
<p align="center">
  <img src="docs/screenshots/landing.png" alt="Landing page" width="85%" />
</p>

### Dashboard
<p align="center">
  <img src="docs/screenshots/dashboard.png" alt="Tenant dashboard" width="85%" />
</p>

### Knowledge Base (URLs, Text, CSV)
<p align="center">
  <img src="docs/screenshots/knowledge-base.png" alt="Knowledge base" width="85%" />
</p>

### Chat Widget on a Website
<p align="center">
  <img src="docs/screenshots/widget.png" alt="Chat widget" width="85%" />
</p>

### Admin Escalation Dashboard
<p align="center">
  <img src="docs/screenshots/escalation.png" alt="Human escalation dashboard" width="85%" />
</p>

---

## Getting Started

### Prerequisites

- Node.js 18 or later
- A Neon PostgreSQL database
- A ScaleKit account
- A Groq or OpenAI API key
- A ZenRows API key

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/makankosappoh/YOUR-REPO-NAME.git
cd YOUR-REPO-NAME

# 2. Install dependencies
npm install

# 3. Create your environment file
cp .env.example .env.local

# 4. Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment Variables

Create `.env.local` and fill in your own values. Check the LLM and ZenRows names against your code.

```env
# Database (Neon PostgreSQL)
DATABASE_URL=

# Authentication (ScaleKit)
SCALEKIT_ENVIRONMENT_URL=
SCALEKIT_CLIENT_ID=
SCALEKIT_CLIENT_SECRET=
SCALEKIT_REDIRECT_URI=http://localhost:3000/YOUR-CALLBACK-PATH

# LLM (use the names your code expects)
GROQ_API_KEY=
OPENAI_API_KEY=

# Web crawling
ZENROWS_API_KEY=

# Public site address (no trailing slash)
NEXT_PUBLIC_WEBSITE_URI=http://localhost:3000
```

> Never commit `.env.local`. Make sure it is listed in `.gitignore`.

---

## Embedding the Widget

After creating a chatbot in the dashboard, copy the snippet and paste it before the closing `</body>` tag of your website:

```html
<script src="https://omnisupportai.vercel.app/widget.js" data-bot-id="YOUR_BOT_ID"></script>
```

<!-- TODO: replace with the exact snippet your dashboard generates. -->

<!-- 📸 PHOTO: screenshot of the embed-code page in the dashboard -->
<p align="center">
  <img src="docs/screenshots/embed-code.png" alt="Embed code" width="70%" />
</p>

---

## Deployment

The app is deployed on **Vercel**, with **Neon** for the database and **ScaleKit** for authentication.

1. Push the repository to GitHub and import it in Vercel.
2. Add the environment variables above under **Project Settings > Environment Variables**. Mark keys and secrets as **Secret**, and use `https://omnisupportai.vercel.app` for `NEXT_PUBLIC_WEBSITE_URI` and the ScaleKit redirect address.
3. In ScaleKit, add the live redirect and logout URLs.
4. Redeploy, so the new variables are used.

---

## Project Structure

```
omnisupport/
├── app/                 # Next.js routes and pages
├── components/          # UI components and chat widget
├── lib/                 # RAG logic, database, helpers
├── public/              # Static files and widget script
├── docs/screenshots/    # README images
└── .env.example
```

<!-- TODO: adjust to match your real folder layout. -->

---

## Roadmap

- [ ] Add more file types (PDF, DOCX)
- [ ] Conversation analytics for each business
- [ ] Multi-language support
- [ ] Rate limiting and usage limits per tenant
- [ ] Automated tests for the RAG pipeline

---

## Credits

This project was built while following this tutorial: [Project walkthrough on YouTube](https://www.youtube.com/watch?v=yXpdhWRKWyI).

**What I added or changed beyond the tutorial:**

- <!-- e.g. my own deployment, extra features, bug fixes, UI changes -->
- <!-- fill this in honestly -->

---

## Author

**Saharsh Sharma**
B.Tech IT, Bhagwan Parshuram Institute of Technology

[LinkedIn](https://www.linkedin.com/in/saharsh-sharma-a5712b287) · [GitHub](https://github.com/makankosappoh)
