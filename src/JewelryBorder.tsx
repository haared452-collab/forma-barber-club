import './jewelry-border.css'

function Star({ opposite = false }: { opposite?: boolean }) {
  return (
    <span className={opposite ? 'opposite-star' : undefined}>
      <span className="spark" />
      <span className="spark tail near" />
      <span className="spark tail far" />
    </span>
  )
}

export function JewelryBorder({ twoStars }: { twoStars: boolean }) {
  return (
    <span aria-hidden="true" className="jewelry-border">
      <Star />
      {twoStars && <Star opposite />}
    </span>
  )
}
