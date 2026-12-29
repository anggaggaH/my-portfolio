# 🧑‍💻 Angga Hermawan – Personal Portfolio

A modern developer portfolio website built with **Next.js 15**, **Sanity CMS**, and **TailwindCSS** to showcase my projects, skills, career timeline, and contact info. This site serves as an online resume + personal brand hub.

> 🔗 Live site: [anggahermawan.com](https://anggahermawan.com)

---

## ✨ Features

- ⚡ Interactive Hero section with animated particles
- 📦 Dynamic project showcase powered by Sanity CMS
- 🎯 Career timeline with scroll-triggered animations
- 🛠️ Tech stack badges with hover effects
- 📃 Certificate display cards
- 📬 Contact form with EmailJS + invisible anti-spam (honeypot, timing, rate limit)
- 🚀 Deployed on [Vercel](https://vercel.com)

---

## 🛠 Tech Stack

- **Frontend**: [Next.js 15](https://nextjs.org), [React 19](https://react.dev), [TypeScript](https://www.typescriptlang.org)
- **Styling**: [TailwindCSS](https://tailwindcss.com), [Framer Motion](https://www.framer.com/motion/)
- **CMS**: [Sanity Studio](https://www.sanity.io/)
- **Email & Security**: [EmailJS](https://www.emailjs.com/) sent server-side, layered anti-spam in `/api/contact`
- **Deployment**: [Vercel](https://vercel.com)

---

## 📁 Project Structure

```bash
my-portfolio/
├── app/                  # Next.js app structure
# │   └── studio/           # Embedded Sanity Studio
├── components/           # Reusable UI components
├── hooks/                # Custom React hooks (e.g. useProjects)
├── sanity/               # Schema + queries for Sanity
├── public/               # Static assets
├── styles/               # Global styles
├── studio/               # Embedded Sanity Studio
└── README.md             # You're here!
```

## 🧪 Running Locally
```bash
git clone https://github.com/anggahermawan/my-portfolio.git
cd my-portfolio
npm install
npm run dev
```

## 📬 Contact
Feel free to reach out via:

🌐 anggahermawan.com

📧 Email: anggah.net@gmail.com

💼 LinkedIn: linkedin.com/in/anggahermawan

## ⭐ Credits
Thanks to:

shadcn/ui for UI inspiration
Sanity.io for a great headless CMS
Framer Motion for buttery animations
