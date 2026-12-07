import { useState } from 'react'
import { Heart, Plus, Sparkles } from 'lucide-react'
import { priceLabel, type Product } from './products'

type Props = { product: Product; wished: boolean; onWish: () => void; onAdd: () => void; onOpen: () => void }

export default function ProductCard({ product: p, wished, onWish, onAdd, onOpen }: Props) {
  const [model, setModel] = useState(false)
  const [modelFailed, setModelFailed] = useState(false)
  const [productFailed, setProductFailed] = useState(false)
  const canShowModel = Boolean(p.modelImage) && !modelFailed
  const toggleModel = () => canShowModel && setModel(value => !value)
  const imageNote = canShowModel ? 'Hover or tap to see it worn' : ''

  return (
    <article className="card" data-product-id={p.id}>
      {!productFailed && <div className="card-image"
        onPointerEnter={event => { if (event.pointerType === 'mouse' && canShowModel) setModel(true) }}
        onPointerLeave={event => { if (event.pointerType === 'mouse') setModel(false) }}>
        <button className="image-toggle" onClick={event => {
          const touchLayout = window.matchMedia('(hover: none)').matches || window.matchMedia('(pointer: coarse)').matches
          if (event.detail === 0 || touchLayout) toggleModel()
        }} aria-pressed={model} aria-label="Toggle original and model-worn image">
          <img src={p.productImage} alt={`${p.name} original product image`} onError={() => setProductFailed(true)} />
          {canShowModel && <img className={model ? 'worn shown' : 'worn'} src={p.modelImage!}
            alt={`${p.name} matching model-worn image`} onError={() => { setModelFailed(true); setModel(false) }} />}
        </button>
        <button className={wished ? 'heart saved' : 'heart'} onClick={onWish} aria-label="Toggle wishlist">
          <Heart fill={wished ? 'currentColor' : 'none'} />
        </button>
        {imageNote && <span className="image-note"><Sparkles size={13} />{imageNote}</span>}
        <button className="quick" disabled={p.price === null} onClick={onAdd}>
          {p.price === null ? 'Price to be announced' : 'Quick add'} <Plus size={14} />
        </button>
      </div>}
      <div className="card-info">
        <button onClick={onOpen}>{p.name}</button>
        <span>{priceLabel(p)}</span>
        <small>{p.category} · {p.colour}</small>
      </div>
    </article>
  )
}
