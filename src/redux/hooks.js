import { useDispatch, useSelector } from 'react-redux'
import {
  setActiveSection,
  toggleMenu,
  closeMenu,
  toggleAnimations,
  setTheme,
  setScrollPosition,
} from './slices/uiSlice'

// UI Hooks
export const useUI = () => {
  const dispatch = useDispatch()
  const ui = useSelector((state) => state.ui)

  return {
    ...ui,
    setActiveSection: (section) => dispatch(setActiveSection(section)),
    toggleMenu: () => dispatch(toggleMenu()),
    closeMenu: () => dispatch(closeMenu()),
    toggleAnimations: () => dispatch(toggleAnimations()),
    setTheme: (theme) => dispatch(setTheme(theme)),
    setScrollPosition: (position) => dispatch(setScrollPosition(position)),
  }
}

// Portfolio Hooks
export const usePortfolio = () => {
  const portfolio = useSelector((state) => state.portfolio)
  return portfolio
}

// Selector hooks
export const useActiveSection = () => useSelector((state) => state.ui.activeSection)
export const useIsMenuOpen = () => useSelector((state) => state.ui.isMenuOpen)
export const useAnimationsEnabled = () => useSelector((state) => state.ui.animationsEnabled)
export const useProjects = () => useSelector((state) => state.portfolio.projects)
export const useSkills = () => useSelector((state) => state.portfolio.skills)
export const useExperience = () => useSelector((state) => state.portfolio.experience)
