# Frontend Developer Portfolio

A modern, animated portfolio website built with **React**, **Redux**, and **Tailwind CSS**. Features smooth animations throughout the entire project using Framer Motion and showcases best practices for state management with Redux.

## 🎯 Features

- ✨ **Smooth Animations**: Framer Motion animations throughout the entire application
- 🎨 **Modern UI**: Beautiful design with gradient text, glowing effects, and transitions
- 📱 **Responsive Design**: Fully responsive on mobile, tablet, and desktop
- 🔄 **Redux State Management**: Proper Redux setup with Redux Toolkit
- 🎭 **Interactive Components**: Hover effects, micro-interactions, and animated transitions
- 🚀 **Performance Optimized**: Code splitting and lazy loading ready
- 🎬 **Hero Section**: Eye-catching intro with animated background elements
- 📊 **Projects Showcase**: Portfolio projects with technologies and links
- 🛠️ **Skills Display**: Tech stack with animated skill bars
- 💼 **Experience Timeline**: Professional timeline with animated indicators
- 📧 **Contact Form**: Interactive contact form with validation
- 🌐 **Social Links**: Connected social media links

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI library
- **Redux Toolkit** - State management
- **React-Redux** - Redux bindings for React
- **Framer Motion** - Animations library
- **Tailwind CSS** - Utility-first CSS framework
- **React Icons** - Icon library
- **Vite** - Build tool and dev server

### Development Tools
- ESLint - Code linting
- PostCSS - CSS processing
- Autoprefixer - CSS vendor prefixes

## 📁 Project Structure

```
src/
├── components/
│   ├── About.jsx          # About section with features
│   ├── Contact.jsx        # Contact form section
│   ├── Experience.jsx     # Experience timeline
│   ├── Footer.jsx         # Footer component
│   ├── Hero.jsx           # Hero/introduction section
│   ├── Navbar.jsx         # Navigation bar
│   ├── Projects.jsx       # Projects showcase
│   └── Skills.jsx         # Skills and proficiency bars
├── redux/
│   ├── store.js           # Redux store configuration
│   ├── hooks.js           # Custom Redux hooks
│   └── slices/
│       ├── uiSlice.js     # UI state management
│       └── portfolioSlice.js # Portfolio data management
├── styles/
│   └── globals.css        # Global styles and animations
├── App.jsx                # Main App component
└── main.jsx               # React DOM entry point
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
cd /Users/2327738/Desktop/Study/PortFolio/PortFolio_FE
```

2. **Install dependencies**
```bash
npm install
```

3. **Start the development server**
```bash
npm run dev
```

The application will start at `http://localhost:3000`

### Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build for production
- `npm run preview` - Preview the production build
- `npm run lint` - Run ESLint

## 📚 Redux Architecture

### Store Structure
```
{
  ui: {
    activeSection: string,
    isMenuOpen: boolean,
    animationsEnabled: boolean,
    theme: string,
    scrollPosition: number
  },
  portfolio: {
    projects: Array,
    skills: Array,
    experience: Array
  }
}
```

### Custom Hooks

The project includes custom Redux hooks in `src/redux/hooks.js`:

```javascript
// UI Hooks
useUI()                    // Get all UI state and dispatch functions
useActiveSection()         // Get current active section
useIsMenuOpen()           // Get menu open status
useAnimationsEnabled()    // Get animations enabled status

// Portfolio Hooks
usePortfolio()            // Get all portfolio data
useProjects()             // Get projects array
useSkills()               // Get skills array
useExperience()           // Get experience array
```

## 🎨 Customization

### Colors
Edit `tailwind.config.js` to customize the color scheme:

```javascript
colors: {
  primary: '#0f172a',        // Main background
  secondary: '#1e293b',      // Secondary background
  accent: '#3b82f6',         // Primary accent
  accentLight: '#60a5fa',    // Light accent
}
```

### Animations
Tailwind animations are configured in `tailwind.config.js`. You can:
- Modify existing keyframes
- Add new animations
- Adjust transition durations

### Portfolio Data
Update portfolio content in `src/redux/slices/portfolioSlice.js`:
- Projects
- Skills
- Experience

## 📱 Sections

### 1. **Navbar**
- Fixed navigation with smooth transitions
- Mobile-responsive menu with animations
- Active section indicator
- Redux-driven state management

### 2. **Hero Section**
- Large animated heading with gradient text
- Animated tech stack icons
- Call-to-action buttons
- Animated background elements
- Scroll indicator

### 3. **About Section**
- About description
- Feature cards with hover effects
- Profile image with animated border
- Download resume button

### 4. **Projects Section**
- Grid layout of featured projects
- Image hover effects with overlay
- Technology tags
- GitHub and demo links
- Glow effects

### 5. **Skills Section**
- Categorized tech skills
- Animated skill bars with percentage
- Hover effects on skill items
- Smooth progress animations

### 6. **Experience Section**
- Timeline layout
- Animated timeline dots
- Experience cards
- Statistics display
- Responsive grid

### 7. **Contact Section**
- Contact information
- Interactive contact form
- Form validation
- Social media links
- Location placeholder

### 8. **Footer**
- Brand information
- Quick links
- Tech stack display
- Copyright information
- Animated background elements

## 🎬 Animation Features

### Key Animation Patterns
1. **Fade In** - Smooth opacity transitions
2. **Slide Animations** - Elements sliding in from sides
3. **Scale Transforms** - Hover and attention effects
4. **Floating Elements** - Continuous gentle floating motion
5. **Glowing Effects** - Box shadow pulsing
6. **Staggered Animations** - Sequential child animations
7. **Rotation** - Spinning elements on hover
8. **Progress Bars** - Animated skill proficiency display

### Framer Motion Usage
All animations use Framer Motion's `motion` components:
- `initial` - Starting state
- `animate` - Target animation state
- `whileHover` - Hover interactions
- `whileTap` - Click interactions
- `transition` - Animation timing

## 💡 Best Practices Demonstrated

### React
- ✅ Functional components with hooks
- ✅ Efficient re-renders with Redux selectors
- ✅ Proper component composition

### Redux
- ✅ Redux Toolkit for simplified setup
- ✅ Slice-based state organization
- ✅ Custom hooks for component integration
- ✅ Proper action creators and reducers

### Tailwind CSS
- ✅ Utility-first approach
- ✅ Custom animations in config
- ✅ Responsive design patterns
- ✅ Dark theme implementation

### Performance
- ✅ Lazy loading ready components
- ✅ Optimized re-renders
- ✅ Efficient animations

## 🔧 Configuration Files

### vite.config.js
Vite configuration with React plugin and development server settings.

### tailwind.config.js
Tailwind CSS configuration with custom animations and colors.

### postcss.config.js
PostCSS configuration for Tailwind CSS processing.

## 📝 Customization Guide

### Change Portfolio Content
1. Edit `src/redux/slices/portfolioSlice.js`
2. Update projects, skills, and experience arrays
3. Connect images from your own gallery

### Modify Colors
1. Open `tailwind.config.js`
2. Update color values in the theme section
3. Rerun `npm run dev`

### Add New Components
1. Create component in `src/components/`
2. Import and add to `App.jsx`
3. Use Redux hooks for state management

### Customize Animations
Edit animation configs in `tailwind.config.js` or use Framer Motion props directly in components.

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

This creates an optimized build in the `dist/` folder.

### Deploy Options
- **Vercel** - Recommended for React apps
- **Netlify** - Simple drag-and-drop deployment
- **GitHub Pages** - Free hosting with GitHub
- **Traditional Hosting** - Copy `dist/` folder

## 📚 Learning Resources

- [React Documentation](https://react.dev)
- [Redux Toolkit Docs](https://redux-toolkit.js.org)
- [Framer Motion Guide](https://www.framer.com/motion)
- [Tailwind CSS Docs](https://tailwindcss.com)
- [Vite Guide](https://vitejs.dev)

## 🤝 Contributing

Feel free to fork and customize this portfolio for your own use!

## 📄 License

This project is open source and available for personal use.

## ✨ Credits

Built with passion using React, Redux, and Tailwind CSS with smooth animations via Framer Motion.

---

**Happy Coding! 🚀**
