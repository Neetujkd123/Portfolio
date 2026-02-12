// Application constants

export const SITE_CONFIG = {
  title: 'Frontend Developer Portfolio',
  description: 'A modern portfolio website built with React, Redux, and Tailwind CSS',
  author: 'Your Name',
  year: new Date().getFullYear(),
  github: 'https://github.com/yourusername',
  linkedin: 'https://linkedin.com/in/yourprofile',
  twitter: 'https://twitter.com/yourhandle',
  email: 'your.email@example.com',
  phone: '+1 (234) 567-890',
}

export const NAVIGATION_ITEMS = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Projects', id: 'projects' },
  { label: 'Skills', id: 'skills' },
  { label: 'Experience', id: 'experience' },
  { label: 'Contact', id: 'contact' },
]

export const ANIMATION_DURATION = {
  fast: 0.3,
  normal: 0.6,
  slow: 0.8,
  verySlow: 1,
}

export const ANIMATION_DELAY = {
  none: 0,
  xs: 0.1,
  sm: 0.2,
  md: 0.3,
  lg: 0.5,
}

export const COLORS = {
  primary: '#0f172a',
  secondary: '#1e293b',
  accent: '#3b82f6',
  accentLight: '#60a5fa',
  success: '#10b981',
  warning: '#f59e0b',
  error: '#ef4444',
  white: '#ffffff',
  black: '#000000',
}

export const BREAKPOINTS = {
  xs: '0px',
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
}

export const Z_INDEX = {
  dropdown: 1000,
  sticky: 1100,
  fixed: 1200,
  backdrop: 1250,
  modal: 1300,
  popover: 1400,
  tooltip: 1500,
}

// Animation presets for Framer Motion
export const FRAMER_MOTION_PRESETS = {
  fadeIn: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    transition: { duration: ANIMATION_DURATION.normal },
  },

  slideInLeft: {
    initial: { opacity: 0, x: -50 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: ANIMATION_DURATION.normal },
  },

  slideInRight: {
    initial: { opacity: 0, x: 50 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: ANIMATION_DURATION.normal },
  },

  slideInUp: {
    initial: { opacity: 0, y: 50 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: ANIMATION_DURATION.normal },
  },

  slideInDown: {
    initial: { opacity: 0, y: -50 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: ANIMATION_DURATION.normal },
  },

  scaleIn: {
    initial: { opacity: 0, scale: 0.8 },
    animate: { opacity: 1, scale: 1 },
    transition: { duration: ANIMATION_DURATION.normal },
  },

  staggerContainer: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    transition: {
      staggerChildren: ANIMATION_DELAY.sm,
      delayChildren: ANIMATION_DELAY.md,
    },
  },

  staggerItem: (delay = 0) => ({
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: ANIMATION_DURATION.normal, delay },
  }),
}

// Form validation patterns
export const VALIDATION_PATTERNS = {
  email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  phone: /^[\d\s\-\+\(\)]+$/,
  url: /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/,
  alphanumeric: /^[a-z0-9]+$/i,
}

// API endpoints (if needed)
export const API_ENDPOINTS = {
  baseURL: process.env.VITE_API_BASE_URL || 'https://api.example.com',
  contact: '/api/contact',
  subscribe: '/api/subscribe',
  analytics: '/api/analytics',
}

// Error messages
export const ERROR_MESSAGES = {
  required: 'This field is required',
  invalidEmail: 'Please enter a valid email address',
  invalidPhone: 'Please enter a valid phone number',
  tooShort: 'Text is too short',
  tooLong: 'Text is too long',
  serverError: 'Server error. Please try again later.',
  networkError: 'Network error. Please check your connection.',
}

// Success messages
export const SUCCESS_MESSAGES = {
  formSubmitted: 'Form submitted successfully!',
  copied: 'Copied to clipboard!',
  saved: 'Changes saved successfully!',
}

// Local storage keys
export const LOCAL_STORAGE_KEYS = {
  theme: 'portfolio_theme',
  animationsEnabled: 'portfolio_animations_enabled',
  scrollPosition: 'portfolio_scroll_position',
  userPreferences: 'portfolio_user_preferences',
}
