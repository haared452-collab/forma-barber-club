import { StrictMode, useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/manrope'
import '@fontsource-variable/oswald'
import { services } from './data/services'
import { works, type Work } from './data/works'
import { contactLinks, contacts } from './data/contacts'
import './style.css'
import './design-preview.css'
import { Faq, VisitSteps } from './VisitSections'
import { JewelryBorder } from './JewelryBorder'
import './interiors.css'
import './design-experiment.css'
import './design-a2.css'
import { GalleryComparison, galleryVariant } from './GalleryComparison'

const navigation = [['about','О клубе'], ['services','Услуги'], ['works','Работы'], ['contacts','Контакты']]

function Brand() {
  return <a className="brand" href="#top" aria-label="FORMA Barber Club, в начало"><strong>FORMA</strong><span>BARBER<br/>CLUB</span></a>
}

type BookingProps = { onBook: () => void }

function Header({ onBook }: BookingProps) {
  const [open, setOpen] = useState(false)
  const [activeHash, setActiveHash] = useState(() => window.location.hash)
  useEffect(() => {
    const syncHash = () => setActiveHash(window.location.hash)
    window.addEventListener('hashchange', syncHash)
    return () => window.removeEventListener('hashchange', syncHash)
  }, [])
  const toggle = useRef<HTMLButtonElement>(null)
  return <header onKeyDown={event => {
    if (open && event.key === 'Escape') { setOpen(false); toggle.current?.focus() }
  }}><div className="shell header"><Brand/>
    <button ref={toggle} className="menu" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>{open ? 'Закрыть ×' : 'Меню ☰'}</button>
    <nav id="nav" aria-label="Разделы сайта" className={open ? 'opened' : ''}>
      {navigation.map(([id, name]) => (
        <a key={id} href={'#' + id} aria-current={activeHash === '#' + id ? 'location' : undefined}
           onClick={() => setOpen(false)}>{name}</a>
      ))}
    </nav>
    <button type="button" className="booking" aria-haspopup="dialog" onClick={() => { setOpen(false); onBook() }}>Записаться</button>
  </div></header>
}

function Hero({ onBook, extendedDesktop }: BookingProps & { extendedDesktop: boolean }) {
  return <section className="cover shell" aria-labelledby="hero">
    <div className="poster">
      <div className="poster-copy"><p className="kicker">Мужская парикмахерская</p>
      <h1 id="hero">FORMA<span>Barber Club</span></h1></div>
      <figure className="portrait">
        <picture>
          <source
            media="(max-width: 680px)"
            srcSet={import.meta.env.BASE_URL + 'images/forma-portrait-mobile-480.webp 480w' + ', ' + import.meta.env.BASE_URL + 'images/forma-portrait-mobile-780.webp 780w'}
            sizes="(max-width: 456px) 92vw, 420px"
          />
          {extendedDesktop && <source
            media="(min-width: 681px)"
            srcSet={import.meta.env.BASE_URL + 'images/forma-portrait-mobile-780.webp 780w' + ', ' + import.meta.env.BASE_URL + 'images/forma-portrait-extended-1086.webp 1086w'}
            sizes="(max-width: 1025px) 58vw, clamp(594px, 50.6vw, 842px)"
          />}
          <img
            src={import.meta.env.BASE_URL + 'images/forma-portrait-780.webp'}
            srcSet={import.meta.env.BASE_URL + 'images/forma-portrait-540.webp 540w' + ', ' + import.meta.env.BASE_URL + 'images/forma-portrait-780.webp 780w' + ', ' + import.meta.env.BASE_URL + 'images/forma-portrait-1086.webp 1086w'}
            sizes="48vw" width="1122" height="1402" fetchPriority="high"
            alt="Мужчина с тёмными волнистыми волосами в белой футболке, профиль вправо"
          />
        </picture>
      </figure>
      <div className="cover-actions">
        <p>Мужские стрижки и уход за бородой.</p>
        <button type="button" className="booking hero-booking" data-star-tone="gold" aria-haspopup="dialog" onClick={onBook}>
          Записаться
          <JewelryBorder twoStars />
        </button>
      </div>
    </div>
    <div className="caption">FORMA / BARBER CLUB</div>
  </section>
}

function About() {
  return (
    <section id="about" className="shell spread club-story" aria-labelledby="about-title">
      <p className="story-index">01 / О клубе</p>
      <h2 id="about-title">Стрижка начинается <em>с разговора.</em></h2>
      <div className="story-arcs" aria-hidden="true" />
      <p className="story-note">Сначала обсуждаем, как ты носишь волосы. Учитываем их текстуру, привычный пробор и время на укладку. Из этих деталей складывается твоя стрижка.</p>
    </section>
  )
}

function Services() {
  return (
    <section id="services" className="price-sheet">
      <div className="shell spread price-inner">
        <div className="price-heading">
          <h2>Услуги</h2>
          <p>Демонстрационные цены</p>
        </div>
        <dl>
          {services.map(service => (
            <div className="price-line" key={service.name}>
              <dt>{service.name}</dt>
              <dd className="service-note">{service.description}</dd>
              <dd>{service.price.toLocaleString('ru-RU')} ₽</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

function WorkImage({ work }: { work: Work }) {
  return work.image
    ? <img src={work.image} alt={work.description || work.title} loading="lazy" />
    : <div className="work-cover">Ваши работы</div>
}

function Works() {
  const viewer = useRef<HTMLDialogElement>(null)
  const [selected, setSelected] = useState<Work | null>(null)
  return <section id="works" className="shell section">
    <h2>Наши работы</h2>
    <div className="gallery">{works.map(work => (
      <figure className="work-card" key={work.id}>
        <WorkImage work={work} />
        <button type="button" className="work-control expand" aria-haspopup="dialog"
          aria-label={'Открыть на весь экран — ' + work.title} title="Открыть на весь экран"
          onClick={() => { setSelected(work); viewer.current?.showModal() }}>
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
            <path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/>
          </svg>
        </button>
        <figcaption className="work-title">{work.title}</figcaption>
      </figure>
    ))}</div>
    <dialog className="work-viewer" ref={viewer} aria-label={selected?.title || 'Просмотр работы'} onClose={() => setSelected(null)}>
      {selected && <WorkImage work={selected} />}
      <form method="dialog"><button className="work-control dismiss" aria-label="Закрыть просмотр" autoFocus>×</button></form>
    </dialog>
  </section>
}

function Contacts() {
  const [notice, setNotice] = useState('')
  return (
    <footer id="contacts">
      <div className="shell spread closing">
        <div>
          <h2>Наши контакты</h2>
          <p>Демонстрационный проект. Запись пока недоступна.</p>
        </div>
        <div className="closing-links">
          <div className="phone">{contacts.phone}</div>
          <div className="chats">
            {contactLinks().map(link => link.url
              ? <a key={link.name} href={link.url} target="_blank" rel="noopener noreferrer">{link.name}</a>
              : <button key={link.name} type="button" onClick={() => setNotice(link.notice ?? (link.name + ' · Контакт появится после добавления данных владельца'))}>{link.name}</button>
            )}
          </div>
          <p className="notice" role="status">
            {notice}
          </p>
        </div>
      </div>
      <div className="shell foot"><Brand/></div>
    </footer>
  )
}

function App() {
  const dialog = useRef<HTMLDialogElement>(null)
  const openBooking = () => dialog.current?.showModal()
  const messengers = contactLinks().filter(link => link.name !== '2ГИС' && link.url)
  const params = new URLSearchParams(window.location.search)
  const intro = params.get('intro') === 'classic' ? 'classic' : 'rise'
  const extendedDesktop = params.get('design') !== 'preview'
  const designClass = extendedDesktop ? 'design-preview design-bold' : 'design-preview'
  const path = window.location.pathname.slice(import.meta.env.BASE_URL.length - 1)
  const experiment = path === '/' ? 'a2' : /^\/design-(a2|a|b)\/?$/.exec(path)?.[1]
  const gallery = experiment ? 'editorial' : galleryVariant
  return <div id="top" data-intro={intro} data-edition={experiment === 'a2' ? 'a' : experiment}
    data-refinement={experiment === 'a2' ? 'a2' : undefined} className={designClass}>
    <Header onBook={openBooking}/>
    <main>
      <Hero onBook={openBooking} extendedDesktop={extendedDesktop}/>
      <About/>
      <Services/>
      {gallery ? <GalleryComparison variant={gallery}/> : <Works/>}
      <VisitSteps/>
      <Faq/>
    </main>
    <Contacts/>
    <dialog ref={dialog} className="booking-dialog" aria-labelledby="booking-title">
      <h2 id="booking-title">Запись в FORMA</h2>
      {messengers.length ? <div className="chats">{messengers.map(link =>
        <a key={link.name} href={link.url} target="_blank" rel="noopener noreferrer">{link.name}</a>
      )}</div> : <p>Это демоверсия. Запись откроется, когда клуб добавит мессенджер для связи.</p>}
      <form method="dialog"><button className="booking">Закрыть</button></form>
    </dialog>
  </div>
}

createRoot(document.getElementById('root')!).render(<StrictMode><App/></StrictMode>)
