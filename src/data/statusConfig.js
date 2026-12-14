// The one place the status tracker learns where its API lives.
// Set VITE_STATUS_API_URL at build time to override (no trailing slash).
// The API is the separate Vercel project in status-api/ in this repo.
export const STATUS_API_URL = (import.meta.env?.VITE_STATUS_API_URL || 'https://offline-theory-status-api.vercel.app').replace(/\/$/, '')
