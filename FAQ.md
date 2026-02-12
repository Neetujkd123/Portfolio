# Frequently Asked Questions (FAQ)

## 🚀 Getting Started

### Q: How do I get this project running locally?
**A:** Follow these 3 simple steps:
```bash
cd /Users/2327738/Desktop/Study/PortFolio/PortFolio_FE
npm install
npm run dev
```
Then open `http://localhost:3000` in your browser.

### Q: What are the prerequisites?
**A:** You need:
- Node.js v16 or higher
- npm or yarn
- A code editor (VS Code recommended)
- Basic knowledge of React and JavaScript

### Q: Do I need to know Redux?
**A:** No! But it's helpful. This project uses Redux Toolkit which simplifies Redux significantly. See `README.md` for learning resources.

---

## 🎨 Customization

### Q: How do I change the project information?
**A:** Edit `src/redux/slices/portfolioSlice.js`:
- Update `projects` array
- Update `skills` array
- Update `experience` array

See QUICKSTART.md for detailed instructions.

### Q: How do I change the colors?
**A:** Edit `tailwind.config.js` and modify the colors section:
```javascript
colors: {
  primary: '#your-color',
  secondary: '#your-color',
  accent: '#your-color',
}
```

### Q: Can I change the animations?
**A:** Yes! Two ways:
1. Modify keyframes in `tailwind.config.js`
2. Modify Framer Motion props in component files

### Q: How do I add a new section?
**A:** 
1. Create component in `src/components/YourComponent.jsx`
2. Import and add to `src/App.jsx`
3. Add to navbar in `src/components/Navbar.jsx`

### Q: Can I remove sections?
**A:** Yes! Just:
1. Remove the section from `src/App.jsx`
2. Remove from navbar items
3. Delete the component file (optional)

---

## 🔧 Development

### Q: How does Redux work in this project?
**A:** Two main slices:
- **uiSlice**: Manages UI state (menu, animations, theme)
- **portfolioSlice**: Manages portfolio data (projects, skills, experience)

Custom hooks in `src/redux/hooks.js` provide easy access to state.

### Q: What are custom Redux hooks?
**A:** Functions like `useProjects()`, `useSkills()`, etc. that:
- Get data from Redux store
- Dispatch actions
- Make components cleaner and less code

### Q: How do I add a new Redux slice?
**A:**
1. Create slice file in `src/redux/slices/mySlice.js`
2. Add to store in `src/redux/store.js`
3. Create hooks in `src/redux/hooks.js`
4. Use in components

### Q: Why use Tailwind CSS instead of CSS?
**A:** Tailwind provides:
- Faster development with pre-built utilities
- Consistent design system
- Automatic responsive design
- Easy customization
- Smaller file size

### Q: Can I use CSS-in-JS instead of Tailwind?
**A:** Yes, but you'd need to remove Tailwind and add something like styled-components or Emotion.

---

## 🎬 Animations

### Q: Why are animations not working?
**A:** Check:
1. Framer Motion is installed (`npm install framer-motion`)
2. `animationsEnabled` is true in Redux state
3. Browser console for errors

### Q: How do I turn off animations?
**A:** Update Redux state in Navbar or use the toggle button.

### Q: Can I make animations faster/slower?
**A:** In component files, change transition values:
```javascript
transition={{ duration: 0.3 }}  // Faster (was 0.6)
```

### Q: Are animations allowed on production?
**A:** Yes! Animations are optimized with GPU acceleration and don't significantly impact performance.

---

## 📱 Responsive Design

### Q: Is it mobile responsive?
**A:** Yes! It's fully responsive for:
- Mobile (< 640px)
- Tablet (640px - 1024px)
- Desktop (> 1024px)

### Q: How do I test on mobile?
**A:** During development:
1. Run `npm run dev`
2. Find the "Network" URL (e.g., http://192.168.x.x:3000)
3. Open this URL on your phone

### Q: Do hamburger menus work on mobile?
**A:** Yes! They automatically appear on mobile and tablets.

---

## 🚀 Deployment

### Q: I want to deploy. Where do I start?
**A:** Read DEPLOYMENT.md. Quick summary:
- **Easiest:** Vercel (connects to GitHub)
- **Alternative:** Netlify
- **Free:** GitHub Pages

### Q: Can I use my own domain?
**A:** Yes! All platforms support custom domains.

### Q: Is the site secure after deployment?
**A:** Yes! Security headers are configured in `vercel.json` and `netlify.toml`.

### Q: Will it cost money to deploy?
**A:** 
- Vercel: Free for personal projects
- Netlify: Free with paid options
- GitHub Pages: Free forever
- AWS: Costs apply

### Q: Do environment variables work after deployment?
**A:** Yes! Create `.env.production` for production variables.

---

## 🔄 Updates & Maintenance

### Q: How do I update dependencies?
**A:** Periodically run:
```bash
npm update
```

Or for major updates:
```bash
npm outdated
npm install [package]@latest
```

### Q: How do I keep the portfolio updated?
**A:** 
1. Update content in Redux slices
2. Commit changes to Git
3. Platform auto-deploys (if configured)

### Q: What if I break something?
**A:** 
1. Check browser console for errors
2. Revert the file
3. Check git history: `git log`

---

## 🆘 Troubleshooting

### Q: I see blank page after npm run dev
**A:** 
1. Wait for compilation (check terminal)
2. Hard refresh browser (Cmd+Shift+R)
3. Check console for errors (F12)

### Q: npm install fails
**A:**
```bash
# Clear cache
npm cache clean --force

# Reinstall
npm install
```

### Q: Tailwind styles not showing
**A:**
```bash
# Restart dev server
npm run dev
```

### Q: Animations laggy on mobile
**A:** 
1. Check browser DevTools Performance tab
2. Reduce animation complexity
3. Enable 60fps in settings

### Q: "Cannot find module" error
**A:**
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### Q: Redux DevTools not working
**A:** Install Redux DevTools browser extension:
- Chrome: Redux DevTools
- Firefox: Redux DevTools

### Q: Forms not submitting
**A:** Check:
1. Contact form validation
2. Browser console for errors
3. Backend API endpoint (if configured)

---

## 💻 Performance

### Q: How can I check performance?
**A:** Use Lighthouse:
1. Open DevTools (F12)
2. Go to Lighthouse tab
3. Run audit

### Q: My site loads slowly
**A:** 
1. Optimize images
2. Minify code (`npm run build`)
3. Use CDN
4. Check network tab for slow assets

### Q: Is Vite better than Create React App?
**A:** Yes! Vite is:
- Faster development server
- Faster builds
- Better HMR (Hot Module Replacement)

---

## 🎓 Learning

### Q: Where can I learn more?
**A:** See learning resources in README.md:
- React Docs: https://react.dev
- Redux Docs: https://redux.js.org
- Tailwind Docs: https://tailwindcss.com
- Framer Motion: https://www.framer.com/motion

### Q: Is this suitable for beginners?
**A:** Yes, but it helps to have:
- Basic React knowledge
- Understanding of components
- Familiarity with JavaScript

### Q: What can I learn from this project?
**A:**
- Modern React patterns
- Redux state management
- Tailwind CSS styling
- Framer Motion animations
- Production-ready code structure

---

## 🔐 Security & Privacy

### Q: Is my contact form data secure?
**A:** Currently, it uses a placeholder. To handle real form submissions:
1. Set up backend API
2. Use environment variables for secrets
3. Add CORS headers

### Q: Should I hardcode personal info?
**A:** No! Use environment variables:
```javascript
VITE_EMAIL=your@email.com
```

### Q: What about GDPR/Privacy?
**A:** Add:
- Privacy policy page
- Cookie consent
- Data handling disclosure

---

## 📞 Getting Help

### Q: Where do I report bugs?
**A:** 
1. Check GitHub issues
2. Create a detailed bug report
3. Include screenshots

### Q: Can I contribute?
**A:** Yes! PR (Pull Requests) are welcome.

### Q: Is there a community?
**A:** Join:
- React Discord: https://discord.gg/react
- Redux Gitter: https://gitter.im/reduxjs
- Tailwind Discord: https://tailwindcss.com/discord

### Q: Where can I get support?
**A:** 
- Read docs thoroughly
- Check Stack Overflow
- Check GitHub Discussions
- Ask in community Discord

---

## 🎯 Best Practices

### Q: Should I commit node_modules?
**A:** **No!** Use .gitignore (already configured).

### Q: How often should I commit?
**A:** After each feature/fix (atomic commits).

### Q: Whatis a good commit message?
**A:** Example:
```
feat: Add contact form validation
fix: Fix animation timing on mobile
docs: Update README with deployment guide
```

### Q: Should I use TypeScript?
**A:** Optional! Benefits:
- Type safety
- Better IDE support
- Catches errors early

To add:
1. Rename `.jsx` to `.tsx`
2. Create `tsconfig.json`
3. Install TypeScript

---

## 📊 Analytics & Stats

### Q: How do I track visitors?
**A:** Integrate Google Analytics:
1. Create GA account
2. Add Measurement ID to .env
3. Install @google-analytics/data package

### Q: How do I track form submissions?
**A:** Add event tracking in contact form submission handler.

---

## 🎉 Next Steps

After deploying:
1. ✅ Share with friends/colleagues
2. ✅ Collect feedback
3. ✅ Update based on feedback
4. ✅ Monitor analytics
5. ✅ Keep portfolio updated

---

## 📝 More Questions?

- Check the README.md for full documentation
- Review QUICKSTART.md for common tasks
- Check DEPLOYMENT.md for deployment help
- Review PROJECT_OVERVIEW.md for architecture details

---

**Happy coding! If you have more questions, feel free to reach out! 🚀**
