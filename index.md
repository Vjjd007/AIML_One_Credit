# Vijay E – Portfolio Website

A modern, animated, multi-page React portfolio website for **Vijay E**, a 3rd-year B.E. student specializing in Artificial Intelligence & Machine Learning at K.S. Rangasamy College of Technology, Tiruchengode.

---

## 🚀 Features

- **4 Full Pages**: Home, About, Projects, Contact
- **Custom Animated Cursor** with smooth follower effect
- **Particle Canvas Animation** with connected network graph
- **Typewriter Effect** cycling through roles
- **Animated Skill Bars** triggered on scroll
- **Floating Profile Image** with orbital ring animations
- **Marquee Tech Stack** scrolling ticker
- **Interactive Project Cards** with expand/collapse details
- **Animated Counter** stats on scroll
- **Timeline Education** section with line connectors
- **Working Contact Form** that opens email client
- **Interactive Map Placeholder** with pin + pulse animation
- **Responsive Design** – mobile-first, works on all devices
- **Dark Theme** with cohesive deep-space color palette
- **CSS Variables** for easy theming

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React 18 | UI Framework |
| React Router DOM 6 | Multi-page Routing |
| CSS3 (Custom) | Styling & Animations |
| HTML5 Canvas API | Particle System |
| Google Fonts (Syne + DM Sans + JetBrains Mono) | Typography |

---

## 📁 Project Structure

```
vijay-portfolio/
├── public/
│   └── index.html           # HTML entry with Google Fonts
├── src/
│   ├── assets/
│   │   └── vijay.png        # Profile photo
│   ├── components/
│   │   ├── Navbar.js        # Sticky navigation with mobile menu
│   │   └── Navbar.css
│   ├── pages/
│   │   ├── Home.js          # Landing page with hero, stats, projects preview
│   │   ├── Home.css
│   │   ├── About.js         # Skills, education, certifications, languages
│   │   ├── About.css
│   │   ├── Projects.js      # Project cards with expandable details
│   │   ├── Projects.css
│   │   ├── Contact.js       # Contact form, info, location section
│   │   └── Contact.css
│   ├── styles/
│   │   └── global.css       # Global variables, animations, utilities
│   ├── App.js               # Route configuration + cursor logic
│   └── index.js             # React entry point
├── package.json
└── README.md
```

---

## ⚡ Getting Started

### Prerequisites
- Node.js v16+ installed
- npm or yarn

### Installation

```bash
# 1. Navigate to project folder
cd vijay-portfolio

# 2. Install dependencies
npm install

# 3. Start development server
npm start
```

The site will open at **http://localhost:3000**

### Build for Production

```bash
npm run build
```

This creates an optimized `build/` folder ready for deployment.

---

## 🌐 Deployment Options

### Vercel (Recommended)
```bash
npm install -g vercel
vercel --prod
```

### Netlify
1. Run `npm run build`
2. Drag the `build/` folder to [netlify.com/drop](https://netlify.com/drop)

### GitHub Pages
```bash
npm install gh-pages --save-dev
# Add to package.json: "homepage": "https://yourusername.github.io/vijay-portfolio"
npm run build
npx gh-pages -d build
```

---

## 🎨 Color Palette

| Variable | Value | Use |
|---|---|---|
| `--bg` | `#06060c` | Primary background |
| `--accent` | `#6c63ff` | Primary accent (purple) |
| `--accent2` | `#ff6b6b` | Secondary accent (red) |
| `--accent3` | `#00d4aa` | Tertiary accent (teal) |
| `--text` | `#e8e8f0` | Primary text |
| `--text-dim` | `#8888aa` | Secondary text |

---

## 📄 Pages Overview

### 🏠 Home
- Animated hero with typewriter effect
- Profile photo with floating rings & badges
- Stats strip (CGPA, projects, certs, graduation year)
- Tech stack marquee
- Project preview cards
- CTA section

### 👤 About
- Detailed bio & contact info
- Animated skill bars (Programming, Web, IoT)
- Soft skills showcase
- Education timeline with visual connectors
- Certifications grid
- Language proficiency bars

### 💼 Projects
- 3 detailed project cards (Phono Kit, River Monitor, Fake Cert Detector)
- Expandable cards with features & tech stack
- Domain expertise grid
- Collaboration CTA

### 📬 Contact
- Contact info cards (email, phone, location, college)
- Availability status with tags
- FAQ section
- Interactive contact form (mailto integration)
- Location section with animated map placeholder

---

## 👨‍💻 Developer

**Vijay E**  
B.E. – Artificial Intelligence & Machine Learning  
K.S. Rangasamy College of Technology, Tiruchengode  
📧 vjjdvjjd0@gmail.com  
📞 7708347705  
📍 Erode, Tamil Nadu, India

---

## 📝 License

This portfolio is personal property of Vijay E.  
Feel free to use the structure as inspiration for your own portfolio.

---

*Crafted with ❤️ using React.js*
