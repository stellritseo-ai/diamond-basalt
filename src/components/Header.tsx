import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import {
  ArrowRight,
  Award,
  BookOpen,
  ChevronDown,
  ChevronRight,
  FileCheck2,
  Flame,
  Globe,
  Images,
  Mail,
  Menu,
  Phone,
  Search,
  Sparkles,
  X,
} from 'lucide-react'
import { PRODUCT_PROJECTS, SEARCHABLE_PAGES, SITE_INFO } from '../data/siteData'

const TECH_LINKS = [
  {
    label: 'Technical Info',
    to: '/technical-info',
    desc: 'ACI 440.6-08 guidelines, 3/4″ cover & weight data',
    icon: BookOpen,
  },
  {
    label: 'Basalt Applications',
    to: '/basalt-applications',
    desc: 'Fire protection, 1,450°C HTI & structural composites',
    icon: Flame,
  },
  {
    label: 'ACI Codes & ASTM Standards',
    to: '/basalt-rebar-aci-codes',
    desc: 'ACI 440, ASTM D7205/D7957 & ISO 9001 compliance',
    icon: FileCheck2,
  },
  {
    label: 'More Info & Photo Gallery',
    to: '/more-info',
    desc: 'Full engineering deep-dive, studies & 28 field photos',
    icon: Images,
  },
]

type OpenMenu = 'products' | 'technical' | null

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [openMenu, setOpenMenu] = useState<OpenMenu>(null)
  const hoverPreviewRef = useRef<OpenMenu>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [activeResult, setActiveResult] = useState(0)

  const searchDialogRef = useRef<HTMLDialogElement>(null)
  const mobileDialogRef = useRef<HTMLDialogElement>(null)
  const navRef = useRef<HTMLElement>(null)

  const location = useLocation()
  const navigate = useNavigate()

  const isProductsActive =
    location.pathname === '/basalt-product-list' || location.pathname.startsWith('/project/')
  const isTechActive = TECH_LINKS.some((l) => location.pathname === l.to)

  // Scroll state & subtle reading-progress hairline
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 10)
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      setScrollProgress(docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close menus on route change
  useEffect(() => {
    hoverPreviewRef.current = null
    setOpenMenu(null)
    if (mobileDialogRef.current?.open) mobileDialogRef.current.close()
    if (searchDialogRef.current?.open) searchDialogRef.current.close()
  }, [location.pathname])

  // Global Cmd+K / Ctrl+K shortcut for Spotlight Search
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        if (searchDialogRef.current?.open) {
          searchDialogRef.current.close()
        } else {
          setSearchQuery('')
          setActiveResult(0)
          searchDialogRef.current?.showModal()
        }
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  // Close mega-menu on outside click or Escape
  useEffect(() => {
    if (!openMenu) return
    const onPointerDown = (e: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null)
      }
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenMenu(null)
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [openMenu])

  // Light-dismiss click-outside fallback where closedby="any" isn't natively supported
  useEffect(() => {
    if ('closedBy' in HTMLDialogElement.prototype) return
    const dialogs = [searchDialogRef.current, mobileDialogRef.current].filter(
      Boolean
    ) as HTMLDialogElement[]
    const cleanups: (() => void)[] = []

    dialogs.forEach((dialog) => {
      let pressedOutside = false
      const isOutside = (e: PointerEvent) => {
        const r = dialog.getBoundingClientRect()
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom
      }
      const onDown = (e: PointerEvent) => {
        pressedOutside = isOutside(e)
      }
      const onUp = (e: PointerEvent) => {
        if (pressedOutside && isOutside(e)) dialog.close()
      }
      dialog.addEventListener('pointerdown', onDown)
      dialog.addEventListener('pointerup', onUp)
      cleanups.push(() => {
        dialog.removeEventListener('pointerdown', onDown)
        dialog.removeEventListener('pointerup', onUp)
      })
    })
    return () => cleanups.forEach((fn) => fn())
  }, [])

  const handleMenuEnter = (menu: Exclude<OpenMenu, null>) => {
    if (window.matchMedia('(hover: hover)').matches) {
      hoverPreviewRef.current = menu
      setOpenMenu(menu)
    }
  }

  const handleMenuLeave = (menu: Exclude<OpenMenu, null>) => {
    if (hoverPreviewRef.current === menu) {
      hoverPreviewRef.current = null
      setOpenMenu(null)
    }
  }

  const handleMenuClick = (menu: Exclude<OpenMenu, null>) => {
    // If currently only hover-previewed, pin it open instead of immediately toggling closed
    if (openMenu === menu && hoverPreviewRef.current === menu) {
      hoverPreviewRef.current = null
      return
    }
    hoverPreviewRef.current = null
    setOpenMenu((curr) => (curr === menu ? null : menu))
  }

  const closeMenus = () => {
    hoverPreviewRef.current = null
    setOpenMenu(null)
  }

  const openSearch = () => {
    setSearchQuery('')
    setActiveResult(0)
    searchDialogRef.current?.showModal()
  }

  const openMobile = () => {
    mobileDialogRef.current?.showModal()
  }

  const filteredResults = searchQuery.trim()
    ? SEARCHABLE_PAGES.filter(
      (p) =>
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
    ).slice(0, 8)
    : SEARCHABLE_PAGES.slice(0, 6)

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActiveResult((i) => Math.min(filteredResults.length - 1, i + 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActiveResult((i) => Math.max(0, i - 1))
    } else if (e.key === 'Enter' && filteredResults[activeResult]) {
      e.preventDefault()
      const target = filteredResults[activeResult].path
      searchDialogRef.current?.close()
      navigate(target)
    }
  }

  const handleSearchFormSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    searchDialogRef.current?.close()
    navigate(searchQuery.trim() ? `/search?q=${encodeURIComponent(searchQuery.trim())}` : '/search')
  }

  const getTagForPath = (path: string) => {
    if (path.startsWith('/project/') || path === '/basalt-product-list') return 'Product'
    if (['/technical-info', '/basalt-applications', '/basalt-rebar-aci-codes', '/more-info'].includes(path))
      return 'Technical'
    return 'Page'
  }

  return (
    <div className="hdr-wrap">
      {/* Precision Top Utility Ribbon */}
      <div className="hdr-ribbon">
        <div className="wrap hdr-ribbon__inner">
          <div className="hdr-ribbon__group">
            <span className="hdr-ribbon__badge">
              <span className="hdr-ribbon__pulse" aria-hidden="true" />
              ASTM D7957 &middot; ACI 440 &middot; ISO 9001
            </span>
            <span className="hdr-ribbon__sep" aria-hidden="true" />
            <span className="hdr-ribbon__link" style={{ cursor: 'default' }}>
              <Globe size={12} color="#64748b" aria-hidden="true" />
              <span>USA &bull; Puerto Rico &bull; Costa Rica &bull; South America</span>
            </span>
          </div>

          <div className="hdr-ribbon__group">
            <a href={`tel:${SITE_INFO.phoneFormatted}`} className="hdr-ribbon__link">
              <Phone size={12} color="#e11d48" aria-hidden="true" />
              <span>{SITE_INFO.phone}</span>
            </a>
            <span className="hdr-ribbon__sep" aria-hidden="true" />
            <a href={`mailto:${SITE_INFO.email}`} className="hdr-ribbon__link">
              <Mail size={12} color="#e11d48" aria-hidden="true" />
              <span>{SITE_INFO.email}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Frosted Obsidian Architectural Bar */}
      <header className={`hdr-main${scrolled ? ' is-scrolled' : ''}`}>
        <div className="wrap hdr-main__inner">
          <Link to="/" className="hdr-brand" aria-label={`${SITE_INFO.name} — Home`}>
            <img
              src={SITE_INFO.logo}
              alt={SITE_INFO.name}
              className="hdr-brand__logo"
              width={70}
              height={54}
              fetchPriority="high"
            />
          </Link>

          <nav ref={navRef} className="hdr-nav" aria-label="Primary">
            <ul className="hdr-nav__rail">
              <li>
                <NavLink to="/" end className="hdr-nav__link">
                  Home
                </NavLink>
              </li>

              <li>
                <NavLink to="/basalt-rebar" className="hdr-nav__link">
                  Basalt Rebar
                </NavLink>
              </li>

              {/* Products Visual Mega-Menu */}
              <li
                onMouseEnter={() => handleMenuEnter('products')}
                onMouseLeave={() => handleMenuLeave('products')}
              >
                <button
                  type="button"
                  className={`hdr-nav__trigger${isProductsActive ? ' is-active' : ''}`}
                  aria-expanded={openMenu === 'products'}
                  aria-controls="mega-products"
                  onClick={() => handleMenuClick('products')}
                >
                  <span>Products</span>
                  <ChevronDown size={14} className="hdr-nav__chevron" aria-hidden="true" />
                </button>

                {openMenu === 'products' && (
                  <div id="mega-products" className="hdr-mega hdr-mega--products">
                    <div>
                      <div className="hdr-mega__label">Basalt Reinforcement Catalog (7 Lines)</div>
                      <ul className="hdr-mega__grid">
                        {PRODUCT_PROJECTS.map((p) => {
                          const count = p.rows
                            ? p.rows.reduce((sum, r) => sum + r.length, 0)
                            : p.variants.length
                          return (
                            <li key={p.id}>
                              <Link
                                to={`/project/${p.slug}`}
                                className="hdr-mega__item"
                                onClick={closeMenus}
                              >
                                <span className="hdr-mega__thumb">
                                  <img src={p.featuredImage} alt="" loading="lazy" />
                                </span>
                                <span>
                                  <span className="hdr-mega__item-title">{p.title}</span>
                                  <span className="hdr-mega__item-meta">
                                    {count} {count === 1 ? 'spec' : 'specs'}
                                  </span>
                                </span>
                              </Link>
                            </li>
                          )
                        })}
                      </ul>
                    </div>

                    <div className="hdr-mega__feature">
                      <div>
                        <span className="hdr-mega__feature-tag">
                          <Sparkles size={12} aria-hidden="true" /> Lab Verified
                        </span>
                        <h4>BasaFlex™ BFRP Rebar</h4>
                        <p>
                          2.5&times; stronger than Grade 60 steel in tension with nearly 4&times;
                          more linear reinforcement per legal freight load.
                        </p>
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                        <Link
                          to="/basalt-product-list"
                          className="hdr-cta"
                          style={{ justifyContent: 'center', height: 36, fontSize: 12.5 }}
                          onClick={closeMenus}
                        >
                          <span>View All 7 Products</span>
                          <ArrowRight size={14} aria-hidden="true" />
                        </Link>
                        <Link
                          to="/contact"
                          className="hdr-mega__item"
                          style={{
                            justifyContent: 'center',
                            padding: '7px 10px',
                            fontSize: 12.5,
                            fontWeight: 600,
                            color: '#334155',
                          }}
                          onClick={closeMenus}
                        >
                          Request Custom Quote
                        </Link>
                      </div>
                    </div>
                  </div>
                )}
              </li>

              {/* Technical Library Mega-Menu */}
              <li
                onMouseEnter={() => handleMenuEnter('technical')}
                onMouseLeave={() => handleMenuLeave('technical')}
              >
                <button
                  type="button"
                  className={`hdr-nav__trigger${isTechActive ? ' is-active' : ''}`}
                  aria-expanded={openMenu === 'technical'}
                  aria-controls="mega-technical"
                  onClick={() => handleMenuClick('technical')}
                >
                  <span>Technical</span>
                  <ChevronDown size={14} className="hdr-nav__chevron" aria-hidden="true" />
                </button>

                {openMenu === 'technical' && (
                  <div id="mega-technical" className="hdr-mega hdr-mega--tech">
                    <div className="hdr-mega__label">Engineering &amp; Compliance Library</div>
                    <ul className="hdr-mega__grid hdr-mega__grid--1">
                      {TECH_LINKS.map((item) => {
                        const Icon = item.icon
                        return (
                          <li key={item.to}>
                            <Link
                              to={item.to}
                              className="hdr-mega__item"
                              onClick={closeMenus}
                            >
                              <span className="hdr-mega__icon" aria-hidden="true">
                                <Icon size={17} />
                              </span>
                              <span>
                                <span className="hdr-mega__item-title">{item.label}</span>
                                <span className="hdr-mega__item-meta">{item.desc}</span>
                              </span>
                            </Link>
                          </li>
                        )
                      })}
                    </ul>
                    <div className="hdr-mega__footer">
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                        <Award size={13} color="#e11d48" aria-hidden="true" />
                        ACI 440.6-08 &middot; ASTM D7957
                      </span>
                      <Link
                        to="/faqs"
                        className="hdr-mega__footer-link"
                        onClick={closeMenus}
                      >
                        Read FAQs &rarr;
                      </Link>
                    </div>
                  </div>
                )}
              </li>

              <li>
                <NavLink to="/faqs" className="hdr-nav__link">
                  FAQs
                </NavLink>
              </li>

              <li>
                <NavLink to="/client-list" className="hdr-nav__link">
                  Distribution
                </NavLink>
              </li>

              <li>
                <NavLink to="/contact" className="hdr-nav__link">
                  Contact
                </NavLink>
              </li>
            </ul>
          </nav>

          <div className="hdr-actions">
            <button
              type="button"
              className="hdr-search-btn"
              onClick={openSearch}
              aria-label="Search site"
              title="Search"
            >
              <Search size={18} aria-hidden="true" />
            </button>

            <Link to="/request-quote" className="hdr-cta">
              <span>Request Quote</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>

            <button
              type="button"
              className="hdr-mobile-btn"
              onClick={openMobile}
              aria-label="Open navigation menu"
            >
              <Menu size={20} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Scroll reading-progress hairline */}
        {scrolled && <div className="hdr-progress" style={{ width: `${scrollProgress}%` }} />}
      </header>

      {/* Dark Obsidian Command-K Search Palette (<dialog>) */}
      <dialog
        ref={searchDialogRef}
        className="cmd-dialog"
        aria-label="Search Diamond Basalt Rebar"
        {...({ closedby: 'any' } as Record<string, string>)}
      >
        <form className="cmd-dialog__bar" onSubmit={handleSearchFormSubmit} role="search">
          <Search size={18} color="#e11d48" aria-hidden="true" />
          <label htmlFor="cmd-search-input" className="visually-hidden">
            Search products, ACI codes, rebar specs, and technical guides
          </label>
          <input
            id="cmd-search-input"
            type="search"
            placeholder="Search products, ACI codes, chopped fiber, rebar specs..."
            autoFocus
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value)
              setActiveResult(0)
            }}
            onKeyDown={handleSearchKeyDown}
          />
          <button
            type="button"
            className="cmd-dialog__close"
            onClick={() => searchDialogRef.current?.close()}
            aria-label="Close search"
          >
            <X size={15} aria-hidden="true" />
          </button>
        </form>

        <div className="cmd-dialog__results">
          {filteredResults.length === 0 ? (
            <p style={{ padding: '22px 14px', color: '#94a3b8', fontSize: 14 }}>
              No matches for &ldquo;{searchQuery}&rdquo;. Try &ldquo;rebar&rdquo;, &ldquo;mesh&rdquo;,
              &ldquo;chopped fiber&rdquo;, or &ldquo;ACI&rdquo;.
            </p>
          ) : (
            filteredResults.map((item, idx) => (
              <Link
                key={item.path}
                to={item.path}
                className={`cmd-dialog__item${idx === activeResult ? ' is-highlighted' : ''}`}
                onMouseEnter={() => setActiveResult(idx)}
                onClick={() => searchDialogRef.current?.close()}
              >
                <div style={{ minWidth: 0 }}>
                  <span className="cmd-dialog__item-title">{item.title}</span>
                  <span className="cmd-dialog__item-desc">{item.excerpt}</span>
                </div>
                <span className="cmd-dialog__tag">{getTagForPath(item.path)}</span>
              </Link>
            ))
          )}
        </div>

        <div className="cmd-dialog__foot">
          <span>↑↓ Navigate &middot; ↵ Open &middot; Esc Close</span>
          <span>DIAMOND BASALT INDEX</span>
        </div>
      </dialog>

      {/* Mobile Slide-Over Drawer (<dialog>) */}
      <dialog
        ref={mobileDialogRef}
        className="hdr-drawer"
        aria-label="Mobile navigation"
        {...({ closedby: 'any' } as Record<string, string>)}
      >
        <div className="hdr-drawer__head">
          <Link
            to="/"
            className="hdr-drawer__brand"
            aria-label={`${SITE_INFO.name} — Home`}
            onClick={() => mobileDialogRef.current?.close()}
          >
            <img src={SITE_INFO.logo} alt={SITE_INFO.name} />
          </Link>
          <button
            type="button"
            className="hdr-drawer__close"
            onClick={() => mobileDialogRef.current?.close()}
            aria-label="Close navigation menu"
            autoFocus
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="hdr-drawer__search-wrap">
          <button
            type="button"
            className="hdr-drawer__search-trigger"
            onClick={() => {
              mobileDialogRef.current?.close()
              openSearch()
            }}
          >
            <Search size={15} color="#0284c7" aria-hidden="true" />
            <span>Search rebar, SKUs, ACI codes...</span>
          </button>
        </div>

        <nav className="hdr-drawer__body" aria-label="Mobile primary">
          <ul className="hdr-drawer__list">
            <li>
              <NavLink to="/" end>
                <span>Home</span>
                <ChevronRight size={15} className="hdr-drawer__chev" aria-hidden="true" />
              </NavLink>
            </li>

            <li>
              <NavLink to="/basalt-rebar">
                <span>Basalt Rebar</span>
                <ChevronRight size={15} className="hdr-drawer__chev" aria-hidden="true" />
              </NavLink>
            </li>

            {/* Collapsible Products Group (All 7 Products) */}
            <li>
              <details className="hdr-drawer__group" open={isProductsActive}>
                <summary className="hdr-drawer__summary">
                  <span className="hdr-drawer__summary-left">
                    <span>Products</span>
                    <span className="hdr-drawer__count">{PRODUCT_PROJECTS.length}</span>
                  </span>
                  <ChevronDown size={16} className="hdr-drawer__group-chev" aria-hidden="true" />
                </summary>

                <div className="hdr-drawer__sub">
                  <Link to="/basalt-product-list" className="hdr-drawer__all-link">
                    <span>View All 7 Basalt Products</span>
                    <ArrowRight size={13} aria-hidden="true" />
                  </Link>
                  <ul className="hdr-drawer__sublist">
                    {PRODUCT_PROJECTS.map((prod) => (
                      <li key={prod.id}>
                        <NavLink to={`/project/${prod.slug}`} className="hdr-drawer__prod-item">
                          <span className="hdr-drawer__prod-thumb">
                            <img src={prod.featuredImage} alt="" loading="lazy" />
                          </span>
                          <span className="hdr-drawer__prod-copy">
                            <strong>{prod.title}</strong>
                            <span>{prod.subheading}</span>
                          </span>
                        </NavLink>
                      </li>
                    ))}
                  </ul>
                </div>
              </details>
            </li>

            {/* Collapsible Technical Library Group */}
            <li>
              <details className="hdr-drawer__group" open={isTechActive}>
                <summary className="hdr-drawer__summary">
                  <span className="hdr-drawer__summary-left">
                    <span>Technical Library</span>
                    <span className="hdr-drawer__count hdr-drawer__count--azure">
                      {TECH_LINKS.length}
                    </span>
                  </span>
                  <ChevronDown size={16} className="hdr-drawer__group-chev" aria-hidden="true" />
                </summary>

                <div className="hdr-drawer__sub">
                  <ul className="hdr-drawer__sublist">
                    {TECH_LINKS.map((item) => {
                      const Icon = item.icon
                      return (
                        <li key={item.to}>
                          <NavLink to={item.to} className="hdr-drawer__tech-item">
                            <span className="hdr-drawer__tech-icon" aria-hidden="true">
                              <Icon size={14} />
                            </span>
                            <span className="hdr-drawer__prod-copy">
                              <strong>{item.label}</strong>
                              <span>{item.desc}</span>
                            </span>
                          </NavLink>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              </details>
            </li>

            <li>
              <NavLink to="/faqs">
                <span>FAQs</span>
                <ChevronRight size={15} className="hdr-drawer__chev" aria-hidden="true" />
              </NavLink>
            </li>

            <li>
              <NavLink to="/client-list">
                <span>Distribution</span>
                <ChevronRight size={15} className="hdr-drawer__chev" aria-hidden="true" />
              </NavLink>
            </li>

            <li>
              <NavLink to="/contact">
                <span>Contact</span>
                <ChevronRight size={15} className="hdr-drawer__chev" aria-hidden="true" />
              </NavLink>
            </li>
          </ul>
        </nav>

        <div className="hdr-drawer__foot">
          <Link
            to="/request-quote"
            className="hdr-cta hdr-drawer__cta"
            onClick={() => mobileDialogRef.current?.close()}
          >
            <span>Request Project Quote</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>

          <div className="hdr-drawer__quick">
            <a href={`tel:${SITE_INFO.phoneFormatted}`} className="hdr-drawer__quick-btn">
              <Phone size={13} color="#26a7ff" aria-hidden="true" />
              <span>{SITE_INFO.phone}</span>
            </a>
            <a href={`mailto:${SITE_INFO.email}`} className="hdr-drawer__quick-btn">
              <Mail size={13} color="#fb7185" aria-hidden="true" />
              <span>Email Desk</span>
            </a>
          </div>

          <div className="hdr-drawer__hours">{SITE_INFO.hours}</div>
        </div>
      </dialog>
    </div>
  )
}
