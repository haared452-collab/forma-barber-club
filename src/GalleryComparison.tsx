import { useEffect, useRef, useState, type PointerEvent } from 'react'
import './gallery-comparison.css'

type Variant = 'classic' | 'editorial' | 'slider'
const galleryAsset = import.meta.env.BASE_URL + 'gallery/'
const variants: Variant[] = ['classic', 'editorial', 'slider']
export const galleryVariant = variants.find(v => window.location.pathname.slice(import.meta.env.BASE_URL.length - 1).replace(/\/$/, '') === '/gallery-' + v)

const collection = [
  ['crop', 'Textured Crop', 'Короткая текстурная чёлка и плотная макушка'],
  ['fade', 'Low Fade', 'Плавный переход у виска и затылка'],
  ['taper', 'Classic Taper', 'Аккуратное сужение длины у виска'],
  ['slick', 'Slick Back', 'Гладкая укладка назад, вид сбоку'],
  ['part', 'Middle Part', 'Длинные пряди с прямым пробором'],
  ['beard', 'Оформление бороды', 'Линия бороды и переход к виску'],
] as const

function Viewer({ index, change, close }: {index: number; change: (i: number) => void; close: () => void}) {
  const ref = useRef<HTMLDialogElement>(null)
  const touch = useRef(0)
  const [slug, title, alt] = collection[index]
  const step = (delta: number) => change((index + delta + collection.length) % collection.length)
  useEffect(() => {
    const dialog = ref.current!
    const trigger = document.activeElement
    dialog.showModal()
    return () => {
      dialog.close()
      if (trigger instanceof HTMLElement) trigger.focus({preventScroll: true})
    }
  }, [])
  return <dialog ref={ref} className="collection-view" aria-label="Просмотр фотографии" onCancel={e => { e.preventDefault(); close() }}
    onKeyDown={e => {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {e.preventDefault(); step(e.key === 'ArrowLeft' ? -1 : 1)}
    }}>
    <button className="collection-close" autoFocus onClick={close} aria-label="Закрыть просмотр">×</button>
    <img src={galleryAsset+slug+'.webp'} alt={alt} draggable={false}
      onTouchStart={e => {touch.current = e.touches[0].clientX}}
      onTouchEnd={e => {const dx = e.changedTouches[0].clientX - touch.current; if (Math.abs(dx) > 44) step(dx < 0 ? 1 : -1)}} />
    <div className="collection-toolbar">
      <button onClick={() => step(-1)} aria-label="Предыдущая работа">←</button>
      <p aria-live="polite">{title} <small>{index + 1} / {collection.length}</small></p>
      <button onClick={() => step(1)} aria-label="Следующая работа">→</button>
    </div>
  </dialog>
}

export function GalleryComparison({ variant }: {variant: Variant}) {
  const [selected, select] = useState<number | null>(null)
  const [progress, setProgress] = useState(0)
  const track = useRef<HTMLDivElement>(null)
  const drag = useRef<{start: number; scroll: number} | null>(null)
  const dragged = useRef(false)
  const slider = variant === 'slider'
  function updateProgress() {
    const el = track.current!
    setProgress(el.scrollLeft / Math.max(1, el.scrollWidth - el.clientWidth))
  }
  useEffect(() => {
    if (!slider) return
    const observer = new ResizeObserver(updateProgress)
    observer.observe(track.current!)
    return () => observer.disconnect()
  }, [slider])
  function advance(direction: number) {
    const el = track.current!
    const stride = el.children[1].getBoundingClientRect().left - el.children[0].getBoundingClientRect().left
    el.scrollBy({left: direction * stride, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'})
  }
  function moveDrag(e: PointerEvent<HTMLDivElement>) {
    if (!drag.current) return
    const dx = e.clientX - drag.current.start
    if (!dragged.current && Math.abs(dx) < 6) return
    dragged.current = true
    e.currentTarget.setPointerCapture(e.pointerId)
    e.currentTarget.scrollLeft = drag.current.scroll - dx
  }
  return <section id="works" className={'shell section collection collection-'+variant}>
    <h2>Наши работы</h2>
    <p className="collection-note">Демонстрационные изображения</p>
    <div ref={track} className="collection-track" onScroll={slider ? updateProgress : undefined}
      onPointerDown={e => {
        dragged.current = false
        if (slider && e.pointerType === 'mouse' && e.button === 0) drag.current = {start: e.clientX, scroll: e.currentTarget.scrollLeft}
      }}
      onPointerMove={moveDrag} onLostPointerCapture={() => {drag.current = null}}
      onPointerLeave={() => {if (!dragged.current) drag.current = null}}
      onPointerUp={() => {drag.current = null}} onPointerCancel={() => {drag.current = null}}>
      {collection.map(([slug,title,alt],i) => <figure key={slug}>
        <button className="collection-photo" aria-label={'Открыть на весь экран — '+title} aria-haspopup="dialog"
          onClick={e => {if (!dragged.current || e.detail === 0) {e.currentTarget.focus({preventScroll:true}); select(i)}}}>
          <img src={galleryAsset+slug+'-small.webp'} srcSet={galleryAsset+slug+'-small.webp 480w, '+galleryAsset+slug+'.webp 1080w'}
            sizes={variant === 'classic' ? '(max-width: 680px) 46vw, 30vw' : '(max-width: 680px) 80vw, 48vw'} alt={alt} draggable={false} loading="lazy"/>
          <span className="collection-expand" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5"/></svg></span>
        </button>
        <figcaption>{title}</figcaption>
      </figure>)}
    </div>
    {slider && <div className="collection-controls">
      <div className="collection-progress" aria-hidden="true"><i style={{left:(progress*80)+'%'}}/></div>
      <button aria-label="Листать назад" disabled={progress < .001} onClick={() => advance(-1)}>←</button>
      <button aria-label="Листать вперёд" disabled={progress > .999} onClick={() => advance(1)}>→</button>
    </div>}
    {selected !== null && <Viewer index={selected} change={select} close={() => select(null)}/>}
  </section>
}
