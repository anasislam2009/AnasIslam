# 🚀 Futuristic Developer Portfolio

A stunning, production-ready developer portfolio website featuring cutting-edge web technologies including Three.js 3D backgrounds, GSAP animations, and glassmorphism design.

## ✨ Features

### 🎨 Design
- **Modern Dark Theme** with neon cyan, purple, and pink accents
- **Glassmorphism Effects** with backdrop blur and transparency
- **Premium Typography** using Orbitron and Rajdhani fonts
- **Fully Responsive** design for all devices (desktop, tablet, mobile)
- **Custom Scrollbar** with gradient styling

### 🌟 3D Graphics (Three.js)
- **Particle System** with 2000+ animated particles in neon colors
- **Floating Geometric Objects** (torus, octahedron, icosahedron, tetrahedron)
- **Interactive Parallax** effect based on mouse movement
- **Neon Point Lights** for atmospheric lighting
- **Smooth 60fps** animations

### 🎬 Animations (GSAP)
- **Scroll-Triggered Animations** for all sections
- **Hero Section Timeline** with staggered text reveals
- **Smooth Parallax Scrolling** effects
- **Animated Skill Bars** with progress indicators
- **Counter Animations** for statistics
- **3D Hover Effects** on project cards

### 📱 Sections
1. **Home** - Immersive hero section with animated title
2. **About** - Personal introduction with animated statistics
3. **Skills** - Technical skills with animated progress bars
4. **Projects** - Portfolio showcase with 3D hover effects
5. **Contact** - Contact form with floating labels

### 🎯 Interactive Elements
- **Mobile Navigation** with hamburger menu
- **Smooth Scroll** navigation
- **Active Link Highlighting** based on scroll position
- **3D Tilt Effect** on project cards
- **Custom Cursor** (desktop only)
- **Contact Form** with success animations

### ⚡ Performance
- **Optimized Rendering** with requestAnimationFrame
- **Lazy Loading** for images
- **Debounced/Throttled** event handlers
- **Reduced Motion** support for accessibility
- **Minimal Dependencies** (only Three.js and GSAP via CDN)

## 📁 Project Structure

```
futuristic-portfolio/
├── index.html          # Main HTML structure
├── style.css           # Complete CSS with glassmorphism
├── script.js           # Three.js + GSAP animations
├── README.md           # This file
└── assets/             # Assets folder
    ├── images/         # Image assets
    └── models/         # 3D models (optional)
```

## 🚀 Getting Started

### Option 1: Open Directly
Simply open `index.html` in a modern web browser (Chrome, Firefox, Safari, Edge).

### Option 2: Local Server (Recommended)
For best performance, serve the files using a local server:

```bash
# Using Python 3
python3 -m http.server 8000

# Using Node.js (http-server)
npx http-server -p 8000

# Using PHP
php -S localhost:8000
```

Then navigate to `http://localhost:8000` in your browser.

### Option 3: Deploy to GitHub Pages
1. Create a new GitHub repository
2. Push all files to the repository
3. Go to Settings → Pages
4. Select the main branch as source
5. Your portfolio will be live at `https://yourusername.github.io/repository-name`

## 🛠️ Customization

### Update Personal Information
Edit `index.html` to customize:
- Name and title in hero section
- About me text and statistics
- Skills and percentages
- Project details and links
- Contact information

### Modify Colors
Edit CSS variables in `style.css`:
```css
:root {
    --neon-cyan: #00f3ff;
    --neon-purple: #b026ff;
    --neon-pink: #ff006e;
    /* Add your custom colors */
}
```

### Adjust Animations
Modify GSAP timelines in `script.js`:
```javascript
// Example: Change hero animation duration
heroTimeline.from('.hero-title .title-line', {
    duration: 1,  // Change this value
    // ... other properties
});
```

### 3D Background Settings
Customize Three.js particles in `script.js`:
```javascript
const particleCount = 2000;  // Increase/decrease particles
particleMaterial.size = 0.5; // Change particle size
```

## 📦 Dependencies

All dependencies are loaded via CDN (no installation required):
- **Three.js** (r128) - 3D graphics library
- **GSAP** (3.12.2) - Animation library
- **ScrollTrigger** (GSAP plugin) - Scroll-based animations
- **Font Awesome** (6.4.0) - Icons
- **Google Fonts** - Orbitron & Rajdhani

## 🌐 Browser Support

- ✅ Chrome (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Opera

**Note:** Requires a browser with WebGL support for 3D effects.

## 📱 Responsive Breakpoints

- **Desktop**: 1024px and above
- **Tablet**: 768px - 1023px
- **Mobile**: Below 768px

## ♿ Accessibility

- Semantic HTML5 elements
- ARIA labels for interactive elements
- Keyboard navigation support
- Focus indicators
- Reduced motion support for users who prefer it
- Screen reader friendly

## 🎨 Color Palette

| Color | Hex | Usage |
|-------|-----|-------|
| Neon Cyan | `#00f3ff` | Primary accent, links |
| Neon Purple | `#b026ff` | Secondary accent, gradients |
| Neon Pink | `#ff006e` | Tertiary accent, highlights |
| Neon Blue | `#3a86ff` | Buttons, interactive elements |
| Neon Green | `#06ffa5` | Success states, particles |
| Dark Primary | `#0a0a0f` | Background |
| Dark Secondary | `#13131a` | Cards, sections |

## 📝 Code Comments

All code is fully commented for easy understanding:
- **HTML**: Section descriptions and structure notes
- **CSS**: Design system variables and component explanations
- **JavaScript**: Function purposes and algorithm explanations

## 🔧 Troubleshooting

**3D background not showing:**
- Ensure WebGL is enabled in your browser
- Check browser console for errors
- Try a different browser

**Animations not working:**
- Verify GSAP CDN links are loading
- Check internet connection
- Clear browser cache

**Mobile menu not working:**
- Ensure JavaScript is enabled
- Check for console errors

## 📄 License

This project is open source and available for personal and commercial use.

## 🤝 Contributing

Feel free to fork this project and customize it for your own portfolio!

## 📧 Support

For questions or issues, please open an issue on GitHub or contact via the portfolio contact form.

---

**Built with ❤️ using Three.js, GSAP, and modern web technologies**

🌟 **Star this repository if you found it helpful!**
