import { THEME_DARK, THEME_LIGHT, THEME_SYSTEM } from '@/constant'
import type { Theme } from '@/constant'

let mediaQuery: MediaQueryList | null = null
let mediaQueryHandler: ((event: MediaQueryListEvent) => void) | null = null

const applyDarkClass = (isDark: boolean) => {
  if (typeof document === 'undefined') {
    return
  }

  const root = document.documentElement
  root.classList.toggle('dark', isDark)
}

const clearSystemListener = () => {
  if (mediaQuery && mediaQueryHandler) {
    mediaQuery.removeEventListener('change', mediaQueryHandler)
  }

  mediaQuery = null
  mediaQueryHandler = null
}

export const changeTheme = (theme: Theme) => {
  if (typeof window === 'undefined') {
    return
  }

  clearSystemListener()

  switch (theme) {
    case THEME_DARK:
      applyDarkClass(true)
      return
    case THEME_LIGHT:
      applyDarkClass(false)
      return
    case THEME_SYSTEM:
      mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
      applyDarkClass(mediaQuery.matches)
      mediaQueryHandler = (event: MediaQueryListEvent) => {
        applyDarkClass(event.matches)
      }
      mediaQuery.addEventListener('change', mediaQueryHandler)
      return
    default:
      applyDarkClass(false)
  }
}
