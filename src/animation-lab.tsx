import { StrictMode, useRef, useState, type CSSProperties } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/manrope'
import '@fontsource-variable/oswald'
import './style.css'
import { JewelryBorder } from './JewelryBorder'
import './animation-lab.css'

const variants = [
  { key: '1', name: 'Кремовый', color: '#fff1d9' },
  { key: '2', name: 'Приглушённое золото', color: '#c7a477' },
] as const

type Variant = typeof variants[number]

function SampleButton({ variant, onClick }: { variant: Variant; onClick: () => void }) {
  return (
    <button
      type="button"
      className="booking jewelry-booking lab-booking"
      style={{ '--star-color': variant.color } as CSSProperties}
      aria-haspopup="dialog"
      onClick={onClick}
    >
      Записаться
      <JewelryBorder twoStars />
    </button>
  )
}

function AnimationLab() {
  const [speed, setSpeed] = useState(6)
  const [intensity, setIntensity] = useState('balanced')
  const [paused, setPaused] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)
  const openDemo = () => dialog.current?.showModal()

  return (
    <main
      className="lab"
      style={{ '--cycle': speed + 's' } as CSSProperties}
      data-intensity={intensity}
      data-paused={paused}
    >
      <header className="lab-heading">
        <a className="brand" href={import.meta.env.BASE_URL} aria-label="На главную FORMA Barber Club">
          <strong>FORMA</strong><span>BARBER<br />CLUB</span>
        </a>
        <h1>Champagne Gold<span>Jewelry Border</span></h1>
      </header>
      <div className="lab-controls" aria-label="Настройки анимации">
        <label>
          Скорость
          <select value={speed} onChange={event => setSpeed(Number(event.target.value))}>
            {[4, 6, 8].map(value => <option key={value} value={value}>{value} сек.</option>)}
          </select>
        </label>
        <label>
          Интенсивность
          <select value={intensity} onChange={event => setIntensity(event.target.value)}>
            <option value="soft">Soft</option>
            <option value="balanced">Balanced</option>
            <option value="bright">Bright</option>
          </select>
        </label>
        <button type="button" className="lab-pause" onClick={() => setPaused(!paused)}>
          {paused ? 'Продолжить' : 'Пауза'}
        </button>
        <p className="lab-reduced">Движение отключено в настройках устройства.</p>
      </div>
      <div className="lab-grid">
        {variants.map(variant => (
          <section className="lab-example" key={variant.key}>
            <div className="lab-example-heading">
              <h2>А{variant.key} · {variant.name}</h2>
            </div>
            <div className="lab-swatch"><SampleButton variant={variant} onClick={openDemo} /></div>
          </section>
        ))}
      </div>
      <h2 className="lab-context-title">На первом экране</h2>
      <div className="lab-grid">
        {variants.map(variant => (
          <figure className="lab-context" key={variant.key}>
            <figcaption>Б{variant.key} · {variant.name}</figcaption>
            <div className="lab-hero">
              <div className="lab-hero-copy">
                <strong>FORMA</strong>
                <span>Barber Club</span>
                <SampleButton variant={variant} onClick={openDemo} />
              </div>
              <img src={import.meta.env.BASE_URL + 'images/forma-portrait-extended-1086.webp'} alt="" width="1086" height="1357" />
            </div>
          </figure>
        ))}
      </div>
      <dialog ref={dialog} className="booking-dialog" aria-labelledby="lab-demo-title">
        <h2 id="lab-demo-title">Запись в FORMA</h2>
        <p>Кнопка открыла окно. Заявка в этой демонстрации не отправляется.</p>
        <form method="dialog"><button className="booking">Закрыть</button></form>
      </dialog>
    </main>
  )
}

createRoot(document.getElementById('root')!).render(<StrictMode><AnimationLab /></StrictMode>)
