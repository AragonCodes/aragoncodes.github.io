import { createRoot, hydrateRoot } from 'react-dom/client'
import { App } from './App'
import type { Lang } from './content'
import './styles.css'

const lang: Lang = document.documentElement.lang === 'de' ? 'de' : 'en'
const root = document.getElementById('root')!

// Production pages are prerendered (scripts/prerender.mjs); the dev server is not.
if (root.firstElementChild) hydrateRoot(root, <App lang={lang} />)
else createRoot(root).render(<App lang={lang} />)
