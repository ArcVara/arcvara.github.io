import { createContext, use } from 'react'

// Shared by every page of the site: opening the contact form, and whether moving parts run.
export const SiteContext = createContext(null)
export const useSite = () => use(SiteContext)

export const prefersStill = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
