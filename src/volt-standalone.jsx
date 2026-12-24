/**
 * Volt on the homepage.
 *
 * The root route (/) is served from the standalone space.html document,
 * not the React app, so the build's spaceRoot plugin injects this small
 * entry into dist/index.html. It mounts the same VoltBot component in a
 * Shadow DOM so the homepage's own CSS and Volt's CSS cannot affect each
 * other. Internal links are plain anchors here, so they load the real pages.
 */
import { StrictMode } from 'react'
import { BrowserRouter } from 'react-router-dom'
import { createRoot } from 'react-dom/client'
import './styles/fonts.js'
import tokens from './styles/tokens.css?inline'
import VoltBot from './components/VoltBot/VoltBot.jsx'
import css from './components/VoltBot/VoltBot.css?inline'

function mount() {
  if (document.getElementById('volt-root')) return
  const host = document.createElement('div')
  host.id = 'volt-root'
  const shadow = host.attachShadow({ mode: 'open' })
  const style = document.createElement('style')
  // Remap document-level selectors so design tokens land on the host.
  style.textContent = (tokens + '\n' + css)
    .replace(/(^|})\s*(:root|html|body)\s*{/g, '$1:host{')
    + '\n:host{all:initial}\n*,*::before,*::after{box-sizing:border-box}\nbutton,input{font:inherit}'
  shadow.appendChild(style)
  const mountPoint = document.createElement('div')
  shadow.appendChild(mountPoint)
  document.body.appendChild(host)
  createRoot(mountPoint).render(
    <StrictMode>
      <BrowserRouter>
      <VoltBot standalone />
      </BrowserRouter>
    </StrictMode>,
  )
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount)
else mount()
