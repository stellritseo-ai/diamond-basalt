import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/design-system.css'
import './styles/header.css'
import './styles/hero.css'
import './styles/overview.css'
import './styles/products-showcase.css'
import './styles/advantages.css'
import './styles/benchmark.css'
import './styles/material-science.css'
import './styles/lab-verification.css'
import './styles/quote-cta.css'
import './styles/footer.css'
import './styles/page-hero.css'
import './styles/basalt-rebar-page.css'
import './styles/inner-pages.css'
import './styles/request-quote.css'
import App from './App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
)
