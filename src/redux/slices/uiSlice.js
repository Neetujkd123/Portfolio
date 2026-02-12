import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  activeSection: 'home',
  isMenuOpen: false,
  animationsEnabled: true,
  theme: 'dark',
  scrollPosition: 0,
}

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setActiveSection: (state, action) => {
      state.activeSection = action.payload
    },
    toggleMenu: (state) => {
      state.isMenuOpen = !state.isMenuOpen
    },
    closeMenu: (state) => {
      state.isMenuOpen = false
    },
    toggleAnimations: (state) => {
      state.animationsEnabled = !state.animationsEnabled
    },
    setTheme: (state, action) => {
      state.theme = action.payload
    },
    setScrollPosition: (state, action) => {
      state.scrollPosition = action.payload
    },
  },
})

export const {
  setActiveSection,
  toggleMenu,
  closeMenu,
  toggleAnimations,
  setTheme,
  setScrollPosition,
} = uiSlice.actions

export default uiSlice.reducer
