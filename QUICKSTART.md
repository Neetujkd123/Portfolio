# Quick Start Guide

Get your portfolio up and running in 5 minutes!

## 📋 Prerequisites

- Node.js v16+ installed
- npm or yarn package manager
- A code editor (VS Code recommended)
- Terminal/Command line access

## ⚡ Quick Setup

### 1️⃣ Install Dependencies (2 minutes)

```bash
cd /Users/2327738/Desktop/Study/PortFolio/PortFolio_FE
npm install
```

### 2️⃣ Start Development Server (1 minute)

```bash
npm run dev
```

The portfolio will open at: **http://localhost:3000**

### 3️⃣ You're Done! ✨

Start editing any component in `src/` and see changes in real-time!

---

## 🎨 First Changes to Make

### 1. Update Personal Information

**File:** `src/redux/slices/portfolioSlice.js`

```javascript
// Update projects array
const projects = [
  {
    id: 1,
    title: 'Your Project Name',
    description: 'Your project description',
    technologies: ['React', 'Redux'],
    image: 'your-image-url',
    link: 'your-link',
    github: 'your-github-link',
  },
  // ... more projects
]
```

### 2. Update Skills

Add your technical skills:

```javascript
const skills = [
  {
    category: 'Frontend',
    items: ['React', 'Redux', 'JavaScript', 'CSS'],
  },
  // ... more categories
]
```

### 3. Update Experience

**File:** `src/redux/slices/portfolioSlice.js`

```javascript
const experience = [
  {
    id: 1,
    company: 'Your Company',
    position: 'Your Position',
    duration: '2023 - Present',
    description: 'What you accomplished...',
  },
  // ... more experiences
]
```

### 4. Update Contact Info

**File:** `src/components/Contact.jsx`

```javascript
// Update email link
href="mailto:your-email@example.com"

// Update phone link
href="tel:+1234567890"
```

### 5. Update Social Links

**File:** `src/components/Contact.jsx` and `src/components/Footer.jsx`

Update the `socialLinks` array with your social media links.

---

## 🎯 Common Tasks

### Add New Project

1. Open `src/redux/slices/portfolioSlice.js`
2. Add to `projects` array:

```javascript
{
  id: 5,
  title: 'New Project',
  description: 'Description',
  technologies: ['React', 'Redux'],
  image: 'image-url',
  link: '#',
  github: '#',
}
```

### Change Colors

**File:** `tailwind.config.js`

```javascript
colors: {
  primary: '#your-color',
  secondary: '#your-color',
  accent: '#your-color',
  accentLight: '#your-color',
}
```

### Add New Section

1. Create component file in `src/components/`
2. Add section to `src/App.jsx`:

```javascript
<section id="newsection">
  <YourComponent />
</section>
```

3. Add to navbar in `src/components/Navbar.jsx`

### Customize Animations

**Option 1:** Adjust existing animations in `tailwind.config.js`

**Option 2:** Modify Framer Motion props in component files:

```javascript
// Change animation speed
transition={{ duration: 0.5 }}  // was 0.8

// Change animation direction
animate={{ x: 100 }}  // different values

// Add rotation
whileHover={{ rotate: 20 }}
```

---

## 📱 Preview on Mobile

Use Vite's network access during development:

```bash
npm run dev
# Look for: Local: http://localhost:3000
# Network: http://your-ip:3000
```

Access from phone on same network using the Network URL.

---

## 🚀 Ready to Deploy?

### Quick Deployment to Vercel (Recommended)

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Click Deploy!

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment options.

---

## 📁 Important Files Reference

| File | Purpose |
|------|---------|
| `src/App.jsx` | Main component with all sections |
| `src/redux/slices/portfolioSlice.js` | Your content (projects, skills, experience) |
| `src/components/Navbar.jsx` | Navigation menu |
| `src/components/Hero.jsx` | Hero section |
| `tailwind.config.js` | Colors, animations, theme |
| `package.json` | Dependencies and scripts |

---

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Use different port
npm run dev -- --port 3001
```

### Module Not Found Errors
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### CSS Not Applying
```bash
# Rebuild Tailwind CSS
npm run dev  # auto rebuilds
```

### Build Fails
```bash
# Check for errors
npm run lint

# Clear dist and rebuild
rm -rf dist
npm run build
```

---

## 💡 Tips & Tricks

✅ **Hot Reload:** Changes auto-update in browser  
✅ **Redux DevTools:** Inspect state with Redux extension  
✅ **Mobile Responsive:** Test with browser DevTools (F12)  
✅ **Performance:** Check Lighthouse tab in DevTools  
✅ **Animations:** Open DevTools > Performance > Record to analyze  

---

## 📚 Next Steps

1. ✅ Customize content (5 min)
2. ✅ Add your projects (15 min)
3. ✅ Update contact info (5 min)
4. ✅ Test on mobile (5 min)
5. ✅ Deploy to Vercel (5 min)

**Total Time: ~35 minutes to have a live portfolio!**

---

## 🤝 Need Help?

Check these resources:
- [README.md](./README.md) - Full documentation
- [DEPLOYMENT.md](./DEPLOYMENT.md) - Deployment guide
- [React Docs](https://react.dev)
- [Redux Docs](https://redux.js.org)
- [Tailwind Docs](https://tailwindcss.com)

---

**Happy coding! 🚀**

*Feel free to reach out if you have questions or want to customize further.*
