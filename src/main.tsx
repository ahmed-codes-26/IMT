import { useEffect, useLayoutEffect, useRef, useState, type FormEvent, type MouseEvent, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/archivo/latin-400.css'
import '@fontsource/archivo/latin-600.css'
import '@fontsource/ibm-plex-mono/latin-500.css'
import { asset, families, jobs, localize, products, searchProducts, type Language, type Localized } from './catalog'
import { getMaghribEstimate, shopLatitude, shopLongitude } from './shopHours'
import lightningRodPhoto from '../assets/copper-practice/lightning-rod.webp'
import motorPanelPhoto from '../assets/copper-practice/motor-panel.webp'
import waterLinesPhoto from '../assets/copper-practice/water-lines.webp'
import './style.css'

const story = [
  { image: 'copper-rod', name: ['Rod', 'راڈ'], alt: ['Round copper rod with its cut end visible', 'گول کاپر راڈ جس کا کٹا سرا دکھائی دے رہا ہے'], description: ['A solid, round rod is one form of copper conductor', 'ٹھوس، گول راڈ کاپر کنڈکٹر کی ایک شکل ہے'] },
  { image: 'copper-strip-patti', name: ['Strip (patti)', 'پٹی'], alt: ['Long, narrow copper strip with flat faces', 'چپٹی سطحوں والی لمبی اور باریک کاپر پٹی'], description: ['In a flat strip, or patti, copper runs along walls and structures for earthing and lightning protection', 'چپٹی کاپر پٹی عمارتوں اور ڈھانچوں پر ارتھنگ اور بجلی سے تحفظ کے لیے استعمال ہوتی ہے'] },
  { image: 'busbar-panel', name: ['Busbar in a panel', 'پینل میں بسبار'], alt: ['Illustration of copper busbars bolted inside a distribution cabinet', 'ڈسٹری بیوشن کیبنٹ کے اندر بولٹ سے جڑے کاپر بسبار کی تصویر'], description: ['Inside a distribution cabinet, flat, rigid copper busbars carry current between electrical components', 'ڈسٹری بیوشن کیبنٹ کے اندر چپٹے، سخت کاپر بسبار الیکٹریکل پرزوں کے درمیان کرنٹ لے جاتے ہیں'] },
] as const

const heroSizes = '(max-width: 799px) 100vw, (max-width: 1280px) 55vw, calc(50vw + 50px)'
const heroSources = [
  `${asset('copper-hero-720')} 720w`,
  `${asset('copper-hero-1080')} 1080w`,
  `${asset('copper-hero')} 1536w`,
].join(', ')

const copperApplications = [
  {
    image: motorPanelPhoto,
    alt: ['Bolted copper bars inside a motor control panel', 'موٹر کنٹرول پینل کے اندر بولٹ سے جڑے کاپر بسبار'],
    caption: ['Busbars distribute power inside a motor control panel', 'موٹر کنٹرول پینل میں بسبار بجلی تقسیم کرتے ہیں'],
    author: 'ToT89',
    source: 'https://commons.wikimedia.org/wiki/File:2500A_copper_busbars_in_motor_control_panel.jpg',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  },
  {
    image: lightningRodPhoto,
    alt: ['Copper lightning rod fixed to a rooftop ridge', 'چھت کی چوٹی پر لگا کاپر لائٹننگ راڈ'],
    caption: ['A copper rod forms part of a rooftop lightning protection system', 'چھت پر لگا کاپر راڈ آسمانی بجلی سے تحفظ کے نظام کا حصہ ہے'],
    author: 'Ctd 2005',
    source: 'https://commons.wikimedia.org/wiki/File:Lone_Lightning_rod._(21149569).jpg',
    license: 'CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
  },
  {
    image: waterLinesPhoto,
    alt: ['Copper pipes and a shutoff valve on a water supply line', 'پانی کی لائن پر کاپر پائپ اور بند کرنے کا والو'],
    caption: ['Copper tubing carries water through a building’s supply line', 'عمارت میں کاپر پائپ سے پانی کی فراہمی ہوتی ہے'],
    author: 'Tony Webster',
    source: 'https://commons.wikimedia.org/wiki/File:Copper_Water_Pipes_and_Water_Line_Shutoff.jpg',
    license: 'CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
  },
] as const

function initialLanguage(): Language {
  try {
    return localStorage.getItem('imt-language') === 'ur' ? 'ur' : 'en'
  } catch {
    return 'en'
  }
}

function CopperStory({ language }: { language: Language }) {
  const stage = useRef<HTMLDivElement>(null)
  const steps = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const [enhanced, setEnhanced] = useState(false)
  const t = (pair: Localized) => localize(pair, language)

  useEffect(() => {
    const media = matchMedia('(min-width: 800px) and (prefers-reduced-motion: no-preference)')
    function update() { setEnhanced(media.matches) }
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (!enhanced || !steps.current || !stage.current) return
    const elements = Array.from(steps.current.children)
    const images = Array.from(stage.current.querySelectorAll('img'))
    let frame = 0

    function update() {
      frame = 0
      const center = window.innerHeight * .55
      const centers = elements.map((element) => {
        const { top, height } = element.getBoundingClientRect()
        return top + height / 2
      })
      const next = centers.findIndex((position) => position > center)
      let progress = next === -1 ? centers.length - 1 : 0
      if (next > 0) {
        const fraction = (center - centers[next - 1]) / (centers[next] - centers[next - 1])
        const blend = Math.max(0, Math.min(1, (fraction - .16) / .68))
        progress = next - 1 + blend * blend * (3 - 2 * blend)
      }
      images.forEach((image, index) => {
        const distance = Math.abs(progress - index)
        image.style.setProperty('--exposure', String(Math.max(0, 1 - distance)))
        image.style.setProperty('--stage-shift', `${Math.min(distance, 1) * 9}px`)
      })
      setActive(Math.round(progress))
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [enhanced])

  return <section className="story" id="copper-story" aria-labelledby="story-heading">
    <div className="wrap">
      <h2 id="story-heading">{t(['From raw copper', 'خام کاپر سے'])}<br /><span>{t(['to the job', 'کام تک'])}</span></h2>
      <div className={`story-layout ${enhanced ? 'story-enhanced' : ''}`}>
        {enhanced && <div className="story-stage" ref={stage}>
          <div className="stage-images">
            {story.map((item, index) => <img key={item.image} src={asset(item.image)} alt={t(item.alt)} aria-hidden={active !== index} loading="lazy" data-active={active === index} className={item.image === 'busbar-panel' ? 'panel-image' : undefined} />)}
          </div>
          <div className="stage-caption">
            {story.map((item, index) => <a key={item.image} href={`#story-${item.image}`} aria-current={active === index ? 'step' : undefined}>{t(item.name)}</a>)}
          </div>
        </div>}
        <div className="story-steps" ref={steps}>
          {story.map((item, index) => <article className="story-step" key={item.image} id={`story-${item.image}`} data-current={enhanced && active === index}>
            <div className="step-copy">
              <h3>{t(item.name)}</h3>
              <p>{t(item.description)}</p>
            </div>
            {!enhanced && <div className="step-image"><img src={asset(item.image)} className={item.image === 'busbar-panel' ? 'panel-image' : undefined} alt={t(item.alt)} loading="lazy" /></div>}
          </article>)}
        </div>
      </div>
      <section className="copper-practice" aria-labelledby="copper-practice-heading">
        <h3 id="copper-practice-heading">{t(['Copper in practice', 'عملی استعمال میں کاپر'])}</h3>
        <div className="copper-practice-grid">
          {copperApplications.map(({ image, alt, caption, author, source, license, licenseUrl }) => <figure key={image}>
            <img src={image} alt={t(alt)} loading="lazy" decoding="async" />
            <figcaption>
              <p>{t(caption)}</p>
              <small dir="ltr"><a href={source}>{author}</a> · <a href={licenseUrl}>{license}</a></small>
            </figcaption>
          </figure>)}
        </div>
      </section>
    </div>
  </section>
}

type FilterMode = 'family' | 'job'
type Product = typeof products[number]

function ProductGrid({ children }: { children: ReactNode }) {
  const grid = useRef<HTMLUListElement>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if (!grid.current) return
    let active = true
    const images = Array.from(grid.current.querySelectorAll('img'))
    // A failed image should not hold up the rest of the filter results.
    Promise.allSettled(images.map((image) => image.decode())).then(() => {
      if (active) setReady(true)
    })
    return () => { active = false }
  }, [])

  return <ul ref={grid} className="product-grid" data-ready={ready} aria-busy={!ready}>{children}</ul>
}

function Catalog({ language }: { language: Language }) {
  const [query, setQuery] = useState('')
  const [mode, setMode] = useState<FilterMode>('family')
  const [filters, setFilters] = useState({ family: families[0].id as string, job: jobs[0].id as string })
  const [filterMenuOpen, setFilterMenuOpen] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [productClosing, setProductClosing] = useState(false)
  const [productSliding, setProductSliding] = useState(false)
  const results = useRef<HTMLDivElement>(null)
  const searchInput = useRef<HTMLInputElement>(null)
  const filterMenu = useRef<HTMLDivElement>(null)
  const filterToggle = useRef<HTMLButtonElement>(null)
  const detail = useRef<HTMLDialogElement>(null)
  const productTrigger = useRef<HTMLButtonElement>(null)
  const pointerStartedOutside = useRef(false)
  const swipeStart = useRef<{ id: number; x: number; y: number } | null>(null)
  const t = (pair: Localized) => localize(pair, language)
  const options = mode === 'family' ? families : jobs
  const family = mode === 'family' ? families.find((item) => item.id === filters.family) : undefined
  const job = mode === 'job' ? jobs.find((item) => item.id === filters.job) : undefined
  const matches = searchProducts(query)
  const isSearching = matches !== null
  const visible = matches ?? products.filter((item) => (
    family && (item.family === family.id || (family.id === 'earthing' && item.id === 'copper-strip-patti'))
  ) || job?.products.some((id) => id === item.id))
  const active = family ?? job ?? families[0]
  const productIndex = visible.findIndex((item) => item.id === selectedProduct?.id)
  const filterKey = `${mode}-${filters[mode]}`
  const previousFilter = useRef(filterKey)
  const arrows = language === 'ur' ? -1 : 1

  useLayoutEffect(() => {
    if (selectedProduct && !detail.current?.open) detail.current?.showModal()
  }, [selectedProduct])

  useLayoutEffect(() => {
    if (previousFilter.current === filterKey) return
    previousFilter.current = filterKey
    const pane = results.current
    const headerInset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingBlockStart)
    if (pane && pane.getBoundingClientRect().top < headerInset) pane.scrollIntoView({ block: 'start', behavior: 'instant' })
  }, [filterKey])

  useEffect(() => {
    if (!filterMenuOpen) return
    function closeOnOutsidePress(event: PointerEvent) {
      if (event.target instanceof Node && !filterMenu.current?.contains(event.target)) setFilterMenuOpen(false)
    }
    document.addEventListener('pointerdown', closeOnOutsidePress)
    return () => document.removeEventListener('pointerdown', closeOnOutsidePress)
  }, [filterMenuOpen])

  function changeMode(nextMode: FilterMode) {
    setMode(nextMode)
    setFilterMenuOpen(false)
  }

  function selectFilter(id: string) {
    setFilters((current) => ({ ...current, [mode]: id }))
    if (filterMenuOpen) {
      setFilterMenuOpen(false)
      filterToggle.current?.focus({ preventScroll: true })
    }
  }

  function openProduct(product: Product, trigger: HTMLButtonElement) {
    productTrigger.current = trigger
    setProductSliding(false)
    setSelectedProduct(product)
  }

  function moveProduct(step: number) {
    if (productClosing || productIndex < 0) return
    const nextProduct = visible[productIndex + step]
    if (nextProduct) {
      setProductSliding(true)
      setSelectedProduct(nextProduct)
    }
  }

  function closeProduct() {
    const panel = detail.current
    if (!panel?.open || productClosing) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      panel.close()
      return
    }
    const style = getComputedStyle(panel)
    panel.style.setProperty('--product-close-start', style.transform)
    panel.style.setProperty('--product-opacity-start', style.opacity)
    panel.style.setProperty('--backdrop-close-start', getComputedStyle(panel, '::backdrop').opacity)
    setProductClosing(true)
  }

  const filterLabel = mode === 'family' ? t(['Materials', 'میٹریل']) : t(['Jobs', 'کام'])
  const filterItems = options.map((item) => <li key={item.id}>
    <button type="button" aria-pressed={filters[mode] === item.id} onClick={() => selectFilter(item.id)}>{t(item.name)}</button>
  </li>)

  return <section className="catalog wrap" id="catalog" aria-labelledby="catalog-heading">
    <h2 id="catalog-heading">{t(['Product catalog', 'مصنوعات کا کیٹلاگ'])}</h2>
    <div className="catalog-search" role="search" aria-labelledby="catalog-search-label">
      <label id="catalog-search-label" htmlFor="catalog-search">{t(['Search products', 'مصنوعات تلاش کریں'])}</label>
      <div className="catalog-search-field">
        <input id="catalog-search" ref={searchInput} type="search" dir="auto" value={query}
          placeholder={t(['e.g. copper rod or cable gland', 'مثلاً کاپر راڈ یا کیبل گلینڈ'])}
          aria-controls="catalog-results" onChange={(event) => setQuery(event.target.value)} />
        {query && <button type="button" onClick={() => {
          setQuery('')
          searchInput.current?.focus()
        }}>{t(['Clear', 'صاف کریں'])}</button>}
      </div>
    </div>
    <div className="catalog-layout" data-searching={isSearching}>
      <div className="catalog-controls" id="jobs" hidden={isSearching}>
        <div className="catalog-modes" role="group" aria-label={t(['Browse by', 'تلاش کی قسم'])}>
          <button type="button" aria-pressed={mode === 'family'} aria-controls="catalog-filter-options" onClick={() => changeMode('family')}>{t(['By material', 'میٹریل کے لحاظ سے'])}</button>
          <button type="button" aria-pressed={mode === 'job'} aria-controls="catalog-filter-options" onClick={() => changeMode('job')}>{t(['By job', 'کام کے لحاظ سے'])}</button>
        </div>
        <div id="catalog-filter-options">
          <ul className="filter-options desktop-filter-options" key={mode} aria-label={filterLabel}>{filterItems}</ul>
          <div className="mobile-filter-picker" ref={filterMenu} onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setFilterMenuOpen(false)
          }} onKeyDown={(event) => {
            if (event.key === 'Escape' && filterMenuOpen) {
              setFilterMenuOpen(false)
              filterToggle.current?.focus({ preventScroll: true })
            }
          }}>
            <button type="button" className="filter-picker-trigger" ref={filterToggle} aria-expanded={filterMenuOpen}
              aria-controls="mobile-catalog-options" onClick={() => setFilterMenuOpen((open) => !open)}>
              <span className="sr-only">{filterLabel}: </span>{t(active.name)}
            </button>
            <div className="filter-picker-panel" id="mobile-catalog-options" data-open={filterMenuOpen} inert={!filterMenuOpen}>
              <div className="filter-picker-clip">
                <ul className="filter-options" aria-label={filterLabel}>{filterItems}</ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="catalog-result" id="catalog-results" ref={results} role="region" aria-labelledby="catalog-results-title">
        <div className="result-title">
          <h3 id="catalog-results-title" aria-live="polite">{isSearching ? t(['Search results', 'تلاش کے نتائج']) : t(active.name)}</h3>
          {!isSearching && family && <p>{t(family.description)}</p>}
          <p role="status">{isSearching && (visible.length === 0
            ? t(['No products found. Try another product name.', 'کوئی مصنوعات نہیں ملیں۔ دوسرا نام تلاش کریں۔'])
            : `${visible.length.toLocaleString(language)} ${t([visible.length === 1 ? 'product found' : 'products found', 'نتائج ملے'])}`)}</p>
        </div>
        {visible.length > 0 && <ProductGrid key={isSearching ? 'search' : filterKey}>
          {visible.map((item) => <li className="product" key={item.id}>
            <button type="button" className="product-trigger" aria-haspopup="dialog" onClick={(event) => openProduct(item, event.currentTarget)}>
              <span className="product-image"><img src={asset(item.id)} alt="" fetchPriority="low" decoding="async" /></span>
              <span className="product-label">{t(item.name)}</span>
            </button>
          </li>)}
        </ProductGrid>}
        {visible.length > 0 && <p className="image-caption">{t(['Product images are illustrative', 'مصنوعات کی تصاویر وضاحتی ہیں'])}</p>}
      </div>
    </div>
    <dialog ref={detail} className="product-detail" data-closing={productClosing} aria-labelledby="product-detail-title" aria-describedby="product-detail-copy" onClose={() => {
      swipeStart.current = null
      setSelectedProduct(null)
      setProductClosing(false)
      productTrigger.current?.focus({ preventScroll: true })
    }} onCancel={(event) => {
      event.preventDefault()
      closeProduct()
    }} onAnimationEnd={(event) => {
      if (event.target === event.currentTarget && event.animationName === 'close-product') detail.current?.close()
    }} onKeyDown={(event) => {
      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        event.preventDefault()
        moveProduct(event.key === 'ArrowRight' ? arrows : -arrows)
      }
    }} onPointerDown={(event) => {
      pointerStartedOutside.current = event.target === event.currentTarget
    }} onClick={(event) => {
      if (pointerStartedOutside.current && event.target === event.currentTarget) closeProduct()
      pointerStartedOutside.current = false
    }}>
      <div className="product-detail-inner">
        <div className="product-detail-info">
          <div className="product-title-stack">
            {selectedProduct && visible.map((item) => <h3 key={item.id} id={item.id === selectedProduct.id ? 'product-detail-title' : undefined}
              aria-hidden={item.id !== selectedProduct.id}>{t(item.name)}</h3>)}
          </div>
          <button type="button" className="menu-close" onClick={closeProduct} autoFocus>{t(['Close', 'بند کریں'])}</button>
          <div className="product-description-stack">
            {selectedProduct && visible.map((item) => <p key={item.id} id={item.id === selectedProduct.id ? 'product-detail-copy' : undefined}
              aria-hidden={item.id !== selectedProduct.id}>{t(item.description)}</p>)}
          </div>
        </div>
        <div className="product-detail-stage" onPointerDown={(event) => {
          const compactViewport = matchMedia('(max-width: 799px)').matches
          if (!event.isPrimary || event.button !== 0 || (event.pointerType !== 'touch' && !compactViewport)) return
          swipeStart.current = { id: event.pointerId, x: event.clientX, y: event.clientY }
          event.currentTarget.setPointerCapture(event.pointerId)
        }} onPointerCancel={() => { swipeStart.current = null }} onPointerUp={(event) => {
          const start = swipeStart.current
          if (!start || event.pointerId !== start.id) return
          swipeStart.current = null
          const x = event.clientX - start.x
          const y = event.clientY - start.y
          if (Math.abs(x) >= 45 && Math.abs(x) > Math.abs(y) * 1.3) moveProduct(x < 0 ? arrows : -arrows)
        }}>
          {selectedProduct && <div className="product-detail-track" data-sliding={productSliding} style={{ transform: `translateX(${-productIndex * arrows * 100}%)` }}>
            {visible.map((item, index) => <img key={item.id} className="product-detail-image" src={asset(item.id)} alt={t(item.name)} aria-hidden={index !== productIndex} loading={Math.abs(index - productIndex) <= 1 ? 'eager' : 'lazy'} draggable={false} />)}
          </div>}
        </div>
        <div className="product-pagination" role="group" aria-label={t(['Browse products', 'مصنوعات دیکھیں'])}>
          <button type="button" className="product-previous" aria-disabled={productIndex <= 0} onClick={() => moveProduct(-1)}>
            <span className="product-chevron" aria-hidden="true" />{t(['Previous', 'پچھلا'])}
          </button>
          <span className="product-position" aria-live="polite" aria-atomic="true">
            <span className="sr-only">{selectedProduct && `${t(selectedProduct.name)}, `}</span>
            {productIndex >= 0 && (language === 'ur'
              ? `${(productIndex + 1).toLocaleString('ur')} از ${visible.length.toLocaleString('ur')}`
              : `${productIndex + 1} of ${visible.length}`)}
          </span>
          <button type="button" className="product-next" aria-disabled={productIndex < 0 || productIndex >= visible.length - 1} onClick={() => moveProduct(1)}>
            {t(['Next', 'اگلا'])}<span className="product-chevron" aria-hidden="true" />
          </button>
        </div>
      </div>
    </dialog>
  </section>
}

function SiteHeader({ language, onLanguageChange }: { language: Language; onLanguageChange: (language: Language) => void }) {
  const drawer = useRef<HTMLDialogElement>(null)
  const pendingAnchor = useRef<string | null>(null)
  const holdHeaderUntil = useRef(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const [menuClosing, setMenuClosing] = useState(false)
  const [scrolling, setScrolling] = useState(false)
  const t = (pair: Localized) => localize(pair, language)

  useEffect(() => {
    let timer: number | undefined
    let started: number | undefined
    function onScroll() {
      const time = performance.now()
      started ??= time
      window.clearTimeout(timer)
      if (window.scrollY <= 12) setScrolling(false)
      else if (time - started >= 240 && time >= holdHeaderUntil.current) setScrolling(true)
      timer = window.setTimeout(() => {
        started = undefined
        setScrolling(false)
      }, 160)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.clearTimeout(timer)
    }
  }, [])

  useEffect(() => {
    const desktop = matchMedia('(min-width: 800px)')
    function closeOnDesktop() {
      if (desktop.matches) drawer.current?.close()
    }
    desktop.addEventListener('change', closeOnDesktop)
    return () => desktop.removeEventListener('change', closeOnDesktop)
  }, [])

  function keepHeaderVisible() {
    holdHeaderUntil.current = performance.now() + 900
    setScrolling(false)
  }

  function finishClose() {
    const anchor = pendingAnchor.current
    pendingAnchor.current = null
    drawer.current?.close()
    setMenuOpen(false)
    setMenuClosing(false)
    if (anchor) {
      keepHeaderVisible()
      if (window.location.hash === anchor) document.getElementById(anchor.slice(1))?.scrollIntoView()
      else window.location.hash = anchor
    }
  }

  function closeMenu() {
    const panel = drawer.current
    if (!panel?.open || menuClosing) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) finishClose()
    else {
      panel.style.setProperty('--menu-close-start', getComputedStyle(panel).transform)
      panel.style.setProperty('--backdrop-close-start', getComputedStyle(panel, '::backdrop').opacity)
      setMenuClosing(true)
    }
  }

  function openMenu() {
    setMenuClosing(false)
    drawer.current?.showModal()
    setMenuOpen(true)
  }

  function navigate(event: MouseEvent<HTMLAnchorElement>, mobile: boolean) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    keepHeaderVisible()
    if (mobile) {
      event.preventDefault()
      pendingAnchor.current = event.currentTarget.hash
      closeMenu()
    }
  }

  const navigation = (mobile = false) => (
    <nav aria-label={t(['Main navigation', 'مرکزی نیویگیشن'])}>
      <a href="#copper-story" onClick={(event) => navigate(event, mobile)}><span>{t(['Copper', 'کاپر'])}</span></a>
      <a href="#catalog" onClick={(event) => navigate(event, mobile)}><span>{t(['Catalog', 'کیٹلاگ'])}</span></a>
      <a href="#location" onClick={(event) => navigate(event, mobile)}><span>{t(['Find us', 'ہماری جگہ'])}</span></a>
      <a href="#contact" onClick={(event) => navigate(event, mobile)}><span>{t(['Contact', 'رابطہ'])}</span></a>
    </nav>
  )
  const languages = <div className="language" role="group" aria-label={t(['Language', 'زبان'])}>
    <button type="button" lang="en" aria-label="English" aria-pressed={language === 'en'} onClick={() => onLanguageChange('en')}>EN</button>
    <button type="button" lang="ur" aria-label="اردو" aria-pressed={language === 'ur'} onClick={() => onLanguageChange('ur')}>اردو</button>
  </div>

  return <>
    <header className="site-header" data-scrolling={scrolling && !menuOpen}>
      <div className="wrap header-inner">
        <a className="logo" href="#top" aria-label={t(['Islamabad Metal Traders home', 'اسلام آباد میٹل ٹریڈرز ہوم'])}><img src={asset('imt-logo')} width="360" height="184" alt="" /></a>
        <div className="desktop-navigation">{navigation()}{languages}</div>
        <button className="menu-toggle" type="button" aria-label={t(['Open menu', 'مینو کھولیں'])} aria-expanded={menuOpen} aria-controls="mobile-menu" onClick={openMenu}>
          <span className="menu-icon" aria-hidden="true" />{t(['Menu', 'مینو'])}
        </button>
      </div>
    </header>
    <dialog id="mobile-menu" className="mobile-menu" data-closing={menuClosing} ref={drawer} aria-labelledby="mobile-menu-title" onClose={() => {
      pendingAnchor.current = null
      setMenuOpen(false)
      setMenuClosing(false)
    }} onCancel={(event) => {
      event.preventDefault()
      closeMenu()
    }} onAnimationEnd={(event) => {
      if (event.target === event.currentTarget && event.animationName === 'exit-menu') finishClose()
    }} onClick={(event) => {
      if (event.target === event.currentTarget) closeMenu()
    }}>
      <div className="mobile-menu-inner">
        <div className="mobile-menu-heading">
          <h2 id="mobile-menu-title">{t(['Menu', 'مینو'])}</h2>
          <button type="button" className="menu-close" onClick={closeMenu} autoFocus>{t(['Close', 'بند کریں'])}</button>
        </div>
        {navigation(true)}
        {languages}
      </div>
    </dialog>
  </>
}

const shopMapEmbed = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3319.8006344870732!2d73.0493968!3d33.6882261!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38dfbfdd8054e865%3A0xf7a9ca3459f9228d!2sIslamabad%20Metal%20Traders!5e0!3m2!1sen!2s!4v1796987140812!5m2!1sen!2s'
const shopDirections = `https://www.google.com/maps/dir/?api=1&destination=${shopLatitude}%2C${shopLongitude}`
const shopWhatsApp = '923219508974'
const shopPhoneDisplay = '0321-9508974'
const shopPhoneTel = '+923219508974'
const shopEmails = ['abdul288787@gmail.com', 'abdulsalam03219@gmail.com']
const shopAddress = [
  ['Shop 3, Plot 77, I&T Center', 'دکان ۳، پلاٹ ۷۷، آئی اینڈ ٹی سینٹر'],
  ['Near Suparco Chowk, G-8/1, Islamabad', 'سپارکو چوک کے قریب، جی ۸/۱، اسلام آباد'],
] as const
const storefrontReference = 'https://www.google.com/maps/place/Islamabad+Metal+Traders/@33.6882776,73.0493551,3a,75y,90t/data=!3m8!1e2!3m6!1sCIHM0ogKEICAgICm4onDnwE!2e10!3e12!6shttps:%2F%2Flh3.googleusercontent.com%2Fgps-cs-s%2FANWiy9RZO45agHMbDDji9KGB5LBbcmvPPqGUqic-XYbKLZoxkE-6qD-VX0917Po78JPIl69vcb081DmTBAM5nd_rNtlDZIpFAf9QYSP3NDoLuDDy8l-C5vcF3Xg0foIKkMNYwxddf5WQSg%3Dw203-h203-k-no!7i3072!8i3072!4m7!3m6!1s0x38dfbfdd8054e865:0xf7a9ca3459f9228d!8m2!3d33.6882261!4d73.0493968!10e5!16s%2Fg%2F11pwrysnls'
const [storefrontPhoto] = Object.values(import.meta.glob<string>('../assets/storefront.{webp,jpg,jpeg,png,avif}', {
  eager: true, query: '?url', import: 'default',
}))

function AboutShop({ language }: { language: Language }) {
  const t = (pair: Localized) => localize(pair, language)

  return <section className="about-shop wrap" id="about-shop" aria-labelledby="about-shop-heading">
    <div className="about-shop-copy">
      <h2 id="about-shop-heading">{t(['About the shop', 'دکان کے بارے میں'])}</h2>
      <p>{t([
        'Islamabad Metal Traders specializes in copper and supplies earthing materials, electrical fittings, and hardware from its shop in G-8/1, Islamabad',
        'جی ۸/۱، اسلام آباد میں اسلام آباد میٹل ٹریڈرز کی دکان پر کاپر، ارتھنگ کا سامان، الیکٹریکل فٹنگز اور ہارڈویئر ملتا ہے',
      ])}</p>
    </div>
    <div className="storefront-photo">
      {storefrontPhoto
        ? <img src={storefrontPhoto} alt={t(['Islamabad Metal Traders storefront in G-8/1', 'جی ۸/۱ میں اسلام آباد میٹل ٹریڈرز کی دکان کا سامنے کا منظر'])} loading="lazy" decoding="async" />
        : <div className="storefront-placeholder">
          <p>{t(['Storefront photo', 'دکان کی تصویر'])}</p>
          <a href={storefrontReference} target="_blank" rel="noopener noreferrer">
            {t(['View the 2021 photo on Google Maps', 'گوگل میپس پر ۲۰۲۱ کی تصویر دیکھیں'])}
          </a>
        </div>}
    </div>
  </section>
}

function Location({ language }: { language: Language }) {
  const t = (pair: Localized) => localize(pair, language)
  const [maghribEstimate, setMaghribEstimate] = useState(() => getMaghribEstimate())

  useEffect(() => {
    const refreshEstimate = () => setMaghribEstimate(getMaghribEstimate())
    const timer = window.setInterval(refreshEstimate, 60_000)
    document.addEventListener('visibilitychange', refreshEstimate)
    return () => {
      window.clearInterval(timer)
      document.removeEventListener('visibilitychange', refreshEstimate)
    }
  }, [])

  return <section className="location" id="location" aria-labelledby="location-heading">
    <div className="wrap">
      <h2 id="location-heading">{t(['Where to find us', 'ہم کہاں ہیں'])}</h2>
      <div className="location-layout">
        <div className="location-details">
          <dl className="shop-address">
            <dt>{t(['Shop address', 'دکان کا پتہ'])}</dt>
            <dd>{t(shopAddress[0])}<br />{t(shopAddress[1])}</dd>
          </dl>
          <a className="catalog-link location-link" href={shopDirections} target="_blank" rel="noopener noreferrer">
            {t(['Get Directions', 'راستہ دیکھیں'])}
          </a>
          <dl className="location-contacts">
            <dt>{t(['Phone', 'فون'])}</dt>
            <dd><a className="shop-contact-link" href={`tel:${shopPhoneTel}`}><bdi dir="ltr">{shopPhoneDisplay}</bdi></a></dd>
            <dt>{t(['Email', 'ای میل'])}</dt>
            {shopEmails.map((email) => <dd key={email}>
              <a className="shop-contact-link" href={`mailto:${email}`}><bdi dir="ltr">{email}</bdi></a>
            </dd>)}
          </dl>
          <div className="visit-details">
            <h3>{t(['Before you visit', 'آنے سے پہلے'])}</h3>
            <dl>
              <dt>{t(['Landmark', 'قریبی نشانی'])}</dt>
              <dd>{t(['Suparco Chowk', 'سپارکو چوک'])}</dd>
              <dt>{t(['Opening hours', 'اوقات کار'])}</dt>
              <dd>
                <bdi dir="ltr"><time dateTime="09:00">09:00 AM</time></bdi>{' '}{t(['to Maghrib', 'سے مغرب تک'])}
                {maghribEstimate && <small className="hours-estimate">
                  {t(['Today around', 'آج تقریباً'])}{' '}<bdi dir="ltr">{maghribEstimate}</bdi>
                </small>}
              </dd>
            </dl>
          </div>
        </div>
        <div className="location-map-frame">
          <iframe className="location-map"
            src={shopMapEmbed}
            title={t(['Islamabad Metal Traders on Google Maps', 'گوگل میپس پر اسلام آباد میٹل ٹریڈرز'])}
            loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
        </div>
      </div>
    </div>
  </section>
}

function buildWhatsAppMessage(lang: Language, text: string, name: string) {
  const intro = localize(['Assalam o Alaikum, I would like to know the price and availability of:', 'السلام علیکم، قیمت اور دستیابی معلوم کرنی ہے:'], lang)
  const nameLabel = localize(['Name', 'نام'], lang)
  const footer = localize(['Sent from the Islamabad Metal Traders website', 'اسلام آباد میٹل ٹریڈرز کی ویب سائٹ سے بھیجا گیا'], lang)
  const trimmedName = name.trim()
  const signature = trimmedName ? `${nameLabel}: ${trimmedName}\n` : ''
  return `${intro}\n${text.trim()}\n\n${signature}${footer}`
}

function Contact({ language }: { language: Language }) {
  const [messageText, setMessageText] = useState('')
  const [name, setName] = useState('')
  const [messageError, setMessageError] = useState(false)
  const [status, setStatus] = useState<Localized | null>(null)
  const [manualCopy, setManualCopy] = useState('')
  const messageField = useRef<HTMLTextAreaElement>(null)
  const copyField = useRef<HTMLTextAreaElement>(null)
  const t = (pair: Localized) => localize(pair, language)

  useEffect(() => {
    if (!manualCopy) return
    copyField.current?.focus()
    copyField.current?.select()
  }, [manualCopy])

  function getMessage() {
    if (messageText.trim()) return buildWhatsAppMessage(language, messageText, name)
    setMessageError(true)
    setStatus(null)
    messageField.current?.focus()
  }

  function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const message = getMessage()
    if (!message) return
    const url = `https://wa.me/${shopWhatsApp}?text=${encodeURIComponent(message)}`
    window.open(url, '_blank', 'noopener,noreferrer')
    setManualCopy('')
    setStatus(['Opening WhatsApp...', 'واٹس ایپ کھل رہا ہے…'])
  }

  async function copyMessage() {
    const message = getMessage()
    if (!message) return
    try {
      await navigator.clipboard.writeText(message)
      setManualCopy('')
      setStatus(['Message copied', 'پیغام کاپی ہو گیا'])
    } catch {
      setManualCopy(message)
      setStatus(['The message is selected. Copy it using your device.', 'پیغام منتخب ہے۔ اسے اپنے آلے سے کاپی کریں۔'])
      if (manualCopy === message) {
        copyField.current?.focus()
        copyField.current?.select()
      }
    }
  }

  return <section className="contact wrap" id="contact" aria-labelledby="contact-heading">
    <div className="contact-intro">
      <h2 id="contact-heading">{t(['Send us your size and quantity', 'اپنا سائز اور مقدار ہمیں بھیجیں'])}</h2>
      <p>{t(['Replies on WhatsApp', 'جواب واٹس ایپ پر'])}</p>
      <address>
        {t(shopAddress[0])}<br />{t(shopAddress[1])}<br />
        <a className="shop-contact-link" href={`tel:${shopPhoneTel}`}><bdi dir="ltr">{shopPhoneDisplay}</bdi></a>
      </address>
    </div>
    <form className="contact-form" onSubmit={sendMessage} noValidate onChange={() => {
      setStatus(null)
      setManualCopy('')
    }}>
      <div className="contact-field">
        <label htmlFor="contact-message">{t(['What do you need?', 'آپ کو کیا چاہیے؟'])}</label>
        <textarea id="contact-message" name="message" rows={4} required maxLength={1000} dir="auto" ref={messageField}
          placeholder={t(['e.g. 12 mm copper rod, 20 pcs', 'مثال: 12 ملی میٹر کاپر راڈ، 20 عدد'])}
          aria-invalid={messageError || undefined} aria-describedby={messageError ? 'contact-message-error' : undefined}
          value={messageText} onChange={(event) => {
            setMessageText(event.target.value)
            if (event.target.value.trim()) setMessageError(false)
          }} />
        <p className="contact-error" id="contact-message-error" aria-live="polite">
          {messageError && t(['Please write what you need.', 'براہِ کرم لکھیں کہ آپ کو کیا چاہیے۔'])}
        </p>
      </div>
      <div className="contact-field">
        <label htmlFor="contact-name">{t(['Your name (optional)', 'آپ کا نام (اختیاری)'])}</label>
        <input id="contact-name" name="name" autoComplete="name" dir="auto" value={name}
          onChange={(event) => setName(event.target.value)} />
      </div>
      <div className="contact-actions">
        <button type="submit" className="catalog-link contact-send">
          <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2a10 10 0 0 0-8.66 15L2 22l5.13-1.32A10 10 0 1 0 12 2Zm0 18.2a8.17 8.17 0 0 1-4.2-1.16l-.3-.18-2.96.77.79-2.88-.19-.31A8.2 8.2 0 1 1 12 20.2Zm4.6-6.13c-.25-.13-1.46-.72-1.69-.8-.23-.09-.39-.13-.56.12-.16.25-.64.8-.78.97-.14.16-.29.18-.54.06-.25-.13-1.04-.39-1.98-1.23-.73-.65-1.23-1.46-1.37-1.71-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.17.04-.31-.02-.44-.07-.12-.56-1.34-.77-1.83-.2-.48-.4-.42-.56-.42h-.47c-.17 0-.43.06-.66.31-.23.24-.87.84-.87 2.06 0 1.21.89 2.39 1.01 2.55.12.17 1.75 2.66 4.23 3.74.59.25 1.05.4 1.41.51.59.19 1.13.16 1.56.1.47-.07 1.46-.6 1.67-1.17.2-.58.2-1.07.14-1.18-.06-.1-.23-.16-.48-.29Z" />
          </svg>
          {t(['Send on WhatsApp', 'واٹس ایپ پر بھیجیں'])}
        </button>
        <p className="contact-photo-note">{t(['Have a part photo? Send it in the same chat after.', 'پرزے کی تصویر ہے؟ بعد میں اسی چیٹ میں بھیج دیں۔'])}</p>
        <button type="button" className="contact-copy" onClick={copyMessage}>{t(['Copy message', 'پیغام کاپی کریں'])}</button>
        <p className="contact-status" role="status">{status && t(status)}</p>
      </div>
      {manualCopy && <textarea ref={copyField} rows={6} readOnly dir="auto" value={manualCopy}
        aria-label={t(['Message to copy', 'کاپی کرنے کے لیے پیغام'])} />}
    </form>
  </section>
}

function App() {
  const [language, setLanguage] = useState<Language>(initialLanguage)
  const [heroImageLoaded, setHeroImageLoaded] = useState(false)
  const t = (pair: Localized) => localize(pair, language)

  useEffect(() => {
    const section = document.getElementById(window.location.hash.slice(1))
    section?.scrollIntoView({ block: 'start', behavior: 'instant' })
  }, [])

  useEffect(() => {
    document.documentElement.lang = language
    document.documentElement.dir = language === 'ur' ? 'rtl' : 'ltr'
    document.title = t(['Islamabad Metal Traders | Copper & Electrical Supplies', 'اسلام آباد میٹل ٹریڈرز | کاپر اور الیکٹریکل سپلائیز'])
    if (language === 'ur') void import('@fontsource/noto-nastaliq-urdu/arabic-400.css').catch(() => {})
    try { localStorage.setItem('imt-language', language) } catch { /* Browsing remains available. */ }
  }, [language])

  return <>
    <a className="skip-link" href="#main">{t(['Skip to content', 'مواد پر جائیں'])}</a>
    <SiteHeader language={language} onLanguageChange={setLanguage} />
    <main id="main">
      <section className="hero" id="top" aria-labelledby="hero-heading">
        <div className="wrap hero-inner">
          <div className="hero-copy">
            <p className="eyebrow">{t(['G-8/1 Islamabad', 'جی ۸/۱ اسلام آباد'])}</p>
            <h1 id="hero-heading"><span>{t(['Copper', 'کاپر'])}</span>{t([' & electrical supplies', ' اور الیکٹریکل سپلائیز'])}</h1>
            <p className="hero-tagline">{t(['99% pure copper', '۹۹٪ خالص کاپر'])}</p>
            <p className="hero-description">{t(['Copper, earthing materials, electrical fittings, steel hardware, and solar mounting accessories', 'کاپر، ارتھنگ کا سامان، الیکٹریکل فٹنگز، اسٹیل ہارڈویئر اور سولر ماؤنٹنگ ایکسیسریز'])}</p>
            <a className="catalog-link" href="#catalog">{t(['Explore the catalog', 'کیٹلاگ دیکھیں'])}</a>
          </div>
          <div className="hero-visual" data-loaded={heroImageLoaded}>
            <div className="hero-art">
              <img src={asset('copper-hero')} srcSet={heroSources} sizes={heroSizes} width="1536" height="1024"
                onLoad={() => setHeroImageLoaded(true)} alt={t(['Copper rods and flat stock on a workbench', 'ورک بینچ پر کاپر راڈ اور چپٹی پلیٹیں'])} fetchPriority="high" />
            </div>
          </div>
        </div>
      </section>
      <CopperStory language={language} />
      <AboutShop language={language} />
      <Catalog language={language} />
      <Location language={language} />
      <Contact language={language} />
    </main>
    <footer><div className="wrap footer-inner">
      <a className="logo" href="#top" aria-label={t(['Islamabad Metal Traders home', 'اسلام آباد میٹل ٹریڈرز ہوم'])}><img src={asset('imt-logo')} width="360" height="184" alt="" loading="lazy" /></a>
      <div className="footer-details">
        <p>{t(['G-8/1, Islamabad', 'جی ۸/۱، اسلام آباد'])}</p>
        <p><bdi lang="en" dir="ltr">Made by Ahmed Ali</bdi></p>
      </div>
    </div></footer>
  </>
}

createRoot(document.getElementById('root')!).render(<App />)
