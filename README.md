# Abidur Chowdhury Portfolio

A modern, dynamic portfolio web application built with Next.js, featuring GitHub API integration, PWA capabilities, and a beautiful dark theme.

## 🚀 Features

### Core Features
- **Hero Section** with shadow animations and smooth micro-interactions
- **GitHub Integration** - Auto-fetches public repositories and displays project details
- **Interactive Project Dashboard** with filtering by technology, status, and search
- **Contact Form** with validation and multiple communication channels
- **Testimonials** section showcasing client feedback
- **PWA Support** - Installable as a native app with offline capabilities

### Technical Features
- **Responsive Design** - Mobile-first approach with app-like experience
- **Theme Toggle** - Light/dark mode with system preference detection
- **Smooth Animations** - Framer Motion powered micro-interactions
- **SEO Optimized** - Meta tags, Open Graph, and Twitter Cards
- **Performance Optimized** - Image lazy loading, caching, and code splitting

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui
- **Animations**: CSS animations and transitions
- **Icons**: Lucide React
- **Fonts**: Geist Sans & Geist Mono
- **Deployment**: Vercel
- **Analytics**: Vercel Analytics

## 📱 PWA Features

- Installable on desktop and mobile devices
- Offline support with service worker
- App shortcuts for quick navigation
- Native app-like experience
- Push notification ready (future enhancement)

## 🎨 Design System

- **Colors**: Modern dark theme with purple/green accents
- **Typography**: Clean, readable fonts with proper hierarchy
- **Layout**: Mobile-first responsive design
- **Animations**: Subtle, purposeful micro-interactions
- **Accessibility**: WCAG compliant with proper contrast ratios

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository
\`\`\`bash
git clone https://github.com/mehedipathan/portfolio.git
cd portfolio
\`\`\`

2. Install dependencies
\`\`\`bash
npm install
\`\`\`

3. Run the development server
\`\`\`bash
npm run dev
\`\`\`

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Environment Variables

Create a `.env.local` file in the root directory:

\`\`\`env
# Optional: GitHub Personal Access Token for higher API rate limits
GITHUB_TOKEN=your_github_token_here
\`\`\`

## 📁 Project Structure

\`\`\`
├── app/                    # Next.js app directory
│   ├── globals.css        # Global styles and theme
│   ├── layout.tsx         # Root layout with providers
│   ├── page.tsx          # Homepage
│   ├── not-found.tsx     # 404 page
│   ├── privacy/          # Privacy policy page
│   └── terms/            # Terms of service page
├── components/            # React components
│   ├── ui/               # shadcn/ui components
│   ├── hero-section.tsx  # Hero section with animations
│   ├── navigation.tsx    # Navigation with active states
│   ├── projects-dashboard.tsx # Project filtering and display
│   └── ...               # Other components
├── lib/                  # Utility functions
│   ├── github.ts         # GitHub API integration
│   └── utils.ts          # General utilities
├── public/               # Static assets
│   ├── manifest.json     # PWA manifest
│   ├── icons/            # App icons
│   └── ...               # Other assets
└── README.md             # This file
\`\`\`

## 🔧 Customization

### Personal Information
Update the following files with your information:
- `lib/github.ts` - Change GitHub username
- `components/hero-section.tsx` - Update name and description
- `components/contact-section.tsx` - Update contact details
- `components/testimonials-section.tsx` - Add your testimonials
- `public/manifest.json` - Update app name and description

### Styling
- `app/globals.css` - Modify color scheme and design tokens
- `components/` - Customize component styles and animations

### Content
- `components/about-section.tsx` - Update bio and skills
- `components/skills-section.tsx` - Modify skill categories
- `components/footer.tsx` - Update footer links and information

## 📈 Performance

- **Lighthouse Score**: 95+ across all metrics
- **Core Web Vitals**: Optimized for LCP, FID, and CLS
- **Bundle Size**: Optimized with code splitting and tree shaking
- **Images**: Lazy loaded with Next.js Image optimization

## 🔒 Privacy & Security

- No tracking cookies or analytics beyond Vercel Analytics
- Contact form data is processed securely
- GDPR compliant privacy policy included
- No third-party scripts except essential services

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](https://github.com/mehedipathan/portfolio/issues).

## 📞 Contact

- **Email**: mehedipathantext@gmail.com
- **Website**: https://mehedipathan.online
- **GitHub**: https://github.com/mehedi-pathan
- **LinkedIn**: https://linkedin.com/in/mehedipathan

---

Built with ❤️ by [Mehedi Pathan](https://mehedipathan.online)
\`\`\`

```json file="" isHidden
