# 🚀 Portfolio — Vibe Coder & Technical Developer

A sleek, dark cyberpunk-themed portfolio website built with **Next.js 14**, featuring a Telegram bot contact form integration and one-click Vercel deployment.

---

## ✨ Features

- **Dark Cyberpunk UI** — neon glows, grid backgrounds, scan lines, floating particles
- **Typewriter Hero** — animated role cycling (Vibe Coder, Full-Stack Dev, etc.)
- **Skill Bars** — animated on scroll for both Vibe & Technical skills
- **Project Showcase** — cards with hover effects and glow
- **Telegram Contact** — form submissions go directly to your Telegram bot
- **Fully Responsive** — mobile navbar, flexible grid layouts
- **Vercel Ready** — zero-config deployment

---

## 📁 Project Structure

```
portfolio/
├── app/
│   ├── api/
│   │   └── contact/
│   │       └── route.ts       ← Backend: sends to Telegram
│   ├── components/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   ├── sections/
│   │   ├── HeroSection.tsx
│   │   ├── ProfileSection.tsx
│   │   ├── SkillsSection.tsx
│   │   ├── ProjectsSection.tsx
│   │   └── ContactSection.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── public/
│   └── profile.jpg            ← Add your photo here!
├── .env.local.example
├── vercel.json
└── package.json
```

---

## 🛠️ Local Setup

### 1. Clone & Install

```bash
git clone https://github.com/yourusername/portfolio.git
cd portfolio
npm install
```

### 2. Configure Environment Variables

Copy the example env file:

```bash
cp .env.local.example .env.local
```

Edit `.env.local` and fill in your Telegram credentials:

```env
TELEGRAM_BOT_TOKEN=123456789:ABCdefGHIjklMNOpqrsTUVwxyz
TELEGRAM_CHAT_ID=123456789
```

#### How to get your Telegram credentials:

**Bot Token:**
1. Open Telegram → search `@BotFather`
2. Send `/newbot`
3. Follow prompts to name your bot
4. Copy the token it gives you

**Chat ID:**
1. Open Telegram → search `@userinfobot`
2. Send `/start`
3. It will reply with your Chat ID number

### 3. Add Your Profile Photo

Place your photo at:
```
public/profile.jpg
```

Then in `app/sections/HeroSection.tsx`, replace the SVG placeholder with:
```tsx
import Image from 'next/image'

// Inside the photo div:
<Image src="/profile.jpg" alt="Your Name" fill className="object-cover" />
```

### 4. Personalize Content

Update these files with your real info:

| File | What to update |
|------|---------------|
| `app/layout.tsx` | Page title & meta description |
| `app/sections/HeroSection.tsx` | Your name, description, stats |
| `app/sections/ProfileSection.tsx` | Bio, facts (location, email, GitHub), timeline |
| `app/sections/SkillsSection.tsx` | Skill names, levels, tech stack |
| `app/sections/ProjectsSection.tsx` | Your real projects, links |
| `app/components/Footer.tsx` | Your name |

### 5. Run Dev Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 🚀 Deploy to Vercel

### Option A: Vercel CLI (Recommended)

```bash
npm install -g vercel
vercel
```

Follow the prompts. When asked to set up environment variables, add:
- `TELEGRAM_BOT_TOKEN`
- `TELEGRAM_CHAT_ID`

### Option B: GitHub + Vercel Dashboard

1. Push your code to GitHub:
```bash
git init
git add .
git commit -m "🚀 Initial portfolio"
git remote add origin https://github.com/yourusername/portfolio.git
git push -u origin main
```

2. Go to [vercel.com](https://vercel.com) → **New Project**
3. Import your GitHub repository
4. Add environment variables in the Vercel dashboard:
   - `TELEGRAM_BOT_TOKEN` → your bot token
   - `TELEGRAM_CHAT_ID` → your chat ID
5. Click **Deploy** ✅

---

## 🔧 Customization Tips

### Change Color Theme
Edit `tailwind.config.js` → `colors` section:
```js
accent: '#7c3aed',    // Main purple — change to your brand color
'accent-2': '#06b6d4', // Cyan accent
neon: '#a78bfa',      // Glow color
```

### Add More Projects
In `app/sections/ProjectsSection.tsx`, add to the `projects` array:
```ts
{
  title: 'My New Project',
  desc: 'Description here.',
  tags: ['Next.js', 'TypeScript'],
  status: 'Live',
  color: '#7c3aed',
  icon: '🔥',
  link: 'https://yourproject.com',
}
```

### Update Skills
In `app/sections/SkillsSection.tsx`, adjust `level` (0-100) for each skill.

---

## 🤖 Telegram Message Format

When someone submits the contact form, your Telegram bot receives:

```
🔔 New Portfolio Contact

👤 Name: John Doe
📧 Email: john@example.com
📌 Subject: Project Inquiry

💬 Message:
Hey! I'd love to work with you on...

---
Sent from your portfolio website
```

---

## 📦 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Fonts**: Syne + DM Sans + Space Mono
- **Animations**: CSS keyframes + Intersection Observer
- **Backend**: Next.js API Routes
- **Integration**: Telegram Bot API
- **Hosting**: Vercel

---

## 📝 License

MIT — feel free to use and customize for your own portfolio!
