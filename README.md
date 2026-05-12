# Portfolio Website

A modern, dark-mode portfolio website showcasing full-stack development expertise and Web3 innovation. Built with React, Tailwind CSS, and Motion animations.

![Portfolio Preview](https://img.shields.io/badge/Status-Live-success)
![React](https://img.shields.io/badge/React-18.3.1-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.1.12-06B6D4)

## 🚀 Features

- **Sleek Dark Mode Design** - Purple-to-cyan gradient accents with a modern, tech-forward aesthetic
- **Smooth Animations** - Powered by Motion (formerly Framer Motion) for engaging user interactions
- **Fully Responsive** - Optimized for all device sizes from mobile to desktop
- **Web3 Focus** - Dedicated section highlighting bounty hunting and hackathon achievements
- **Interactive Components** - Hover effects, scroll animations, and dynamic transitions

## 📋 Sections

### Hero Section
- Eye-catching gradient headline
- Professional tagline positioning you as a bridge between Web2 and Web3
- Clear CTAs for viewing projects and hiring for bounties
- Social media links (GitHub, Twitter, Email)

### About Me
- Professional bio highlighting CS background
- Three-column feature grid showcasing core competencies
- Web Development, Backend & Mobile, and Web3 Ecosystem expertise

### Skills & Ecosystems
- Categorized skill display (Frontend, Mobile/Backend, Web3)
- Visual gradient indicators for each category
- Hover animations on skill cards

### Web3 Bounty Hunter
- Achievements from Superteam Earn and Algora platforms
- Hackathon highlights (Personal AI Agents, TokenTon, Nosana x ElizaOS)
- Activity metrics and platform participation

### Featured Projects
1. **MathPlay** - Interactive mathematics learning platform for ages 1-5 (React)
2. **CS Academy** - Comprehensive e-learning LMS for CS students (Java/Android)

Each project includes:
- Challenge/Solution breakdown
- Tech stack display
- External links and GitHub repos

### Contact
- Contact form for inquiries
- Direct social media links
- Professional footer

## 🛠️ Tech Stack

- **Framework:** React 18.3.1
- **Styling:** Tailwind CSS 4.1.12
- **Animations:** Motion (motion/react)
- **Build Tool:** Vite 6.3.5
- **Icons:** Lucide React
- **Package Manager:** pnpm
- **UI Components:** Radix UI primitives

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- pnpm (recommended) or npm

### Installation

1. Clone the repository:
```bash
git clone https://github.com/terryfreezy/portfolio-website.git
cd portfolio-website
```

2. Install dependencies:
```bash
pnpm install
```

3. Start the development server:
```bash
pnpm dev
```

The site will be available at the preview URL provided by the build system.

## 🎨 Customization

### Update Personal Information

1. **Social Links** - Update URLs in:
   - `src/app/components/Hero.tsx` (lines 47-63)
   - `src/app/components/Contact.tsx` (lines 36-41)

2. **Project Information** - Edit project details in:
   - `src/app/components/Projects.tsx`

3. **Skills** - Modify skill categories in:
   - `src/app/components/Skills.tsx`

4. **Bounty Achievements** - Update achievements in:
   - `src/app/components/BountyHunter.tsx`

### Color Scheme

The site uses a purple-to-cyan gradient theme. To customize:
- Gradient classes: `from-purple-*` and `to-cyan-*`
- Theme colors defined in `src/styles/theme.css`

## 📁 Project Structure

```
portfolio-website/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── Hero.tsx          # Landing section
│   │   │   ├── About.tsx         # About section
│   │   │   ├── Skills.tsx        # Skills grid
│   │   │   ├── BountyHunter.tsx  # Web3 achievements
│   │   │   ├── Projects.tsx      # Featured projects
│   │   │   ├── Contact.tsx       # Contact form
│   │   │   └── ui/               # Reusable UI components
│   │   └── App.tsx               # Main app component
│   └── styles/
│       ├── theme.css             # Theme variables
│       ├── fonts.css             # Font imports
│       └── globals.css           # Global styles
├── package.json
├── vite.config.ts
└── README.md
```

## 🌟 Highlights

- **Web3 Native**: Built with a focus on decentralized applications and blockchain technology
- **Performance Optimized**: Fast load times with Vite and optimized React components
- **Accessible**: Semantic HTML and ARIA labels for screen readers
- **SEO Ready**: Meta tags and proper heading structure

## 📝 License

This project is open source and available under the MIT License.

## 🤝 Connect

- **GitHub**: [@terryfreezy](https://github.com/terryfreezy)
- **Location**: Owerri, Imo State
- **Bio**: Freedom Tech Diary

---

Built with ❤️ by CHIMEZIRI FREEDOM | Powered by React + Tailwind CSS
