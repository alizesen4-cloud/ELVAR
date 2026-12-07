import { useState } from 'react'
import { ArrowLeft, ArrowRight, Heart, Minus, Plus, ZoomIn } from 'lucide-react'
import { products, priceLabel, type Product } from './products'
import ProductCard from './ProductCard'

type Props = {
  product: Product
  wished: boolean
  wishlist: string[]
  onWish: () => void
  onToggleWishlist: (id: string) => void
  onAdd: (product: Product, size: string) => void
  onNavigate: (path: string) => void
}
export default function ProductDetail({ product: p, wished, wishlist, onWish, onToggleWishlist, onAdd, onNavigate }: Props) {
  const [size, setSize] = useState(p.sizes[0])
  const [quantity, setQuantity] = useState(1)
  const [active, setActive] = useState(0)
  const [zoom, setZoom] = useState(false)
  const [imageFailed, setImageFailed] = useState(false)
  const [modelFailed, setModelFailed] = useState(false)
  const gallery = [...new Set([p.productImage, ...(p.modelStatus === 'verified' && p.modelImage && !modelFailed ? [p.modelImage] : [])])]
  const related = products.filter(item => item.gender === p.gender && item.id !== p.id).slice(0, 4)
  const changeQuantity = (amount: number) => setQuantity(value => Math.max(1, Math.min(10, value + amount)))
  return <main className="detail">
    <button className="textlink" onClick={() => onNavigate(p.gender === 'Women' ? '/women' : '/men')}><ArrowLeft/> Back to {p.gender}</button>
    <div className="detail-grid">
      <div className={`gallery-wrap ${imageFailed ? 'failed' : ''}`}><div className={`detail-image ${zoom ? 'zoomed' : ''} ${imageFailed ? 'failed' : ''}`} onClick={() => setZoom(value => !value)}>
        {!imageFailed && <img src={gallery[active]} alt={`${p.name} ${active === 0 ? 'original product' : 'model-worn'} view`} onError={() => { if (active > 0) { setModelFailed(true); setActive(0) } else setImageFailed(true) }} />}
        <button className="zoom-control" onClick={event => { event.stopPropagation(); setZoom(value => !value) }} aria-label="Zoom image"><ZoomIn/>{zoom ? 'Zoom out' : 'Zoom image'}</button>
        <small className="image-counter">0{active + 1} / 0{gallery.length}</small>
      </div>{gallery.length > 1 && <div className="gallery-thumbs">{gallery.map((src,index)=><button className={active===index?'active':''} key={src} onClick={()=>{setActive(index);setZoom(false)}} aria-label={index===0?'Show original product':'Show model-worn view'}><img src={src} alt=""/><span>{index===0?'Product':'On model'}</span></button>)}</div>}</div>
      <div className="detail-copy"><small>{p.gender} / {p.category} / {p.id}</small><h1>{p.name}</h1><strong>{priceLabel(p)}</strong><p>{p.description}</p><div className="detail-colour"><i style={{background:p.swatch}}/>Colour · {p.colour}</div>
        <label className="size-label">Select size</label><div className="sizes">{p.sizes.map(item=><button className={size===item?'active':''} key={item} onClick={()=>setSize(item)}>{item}</button>)}</div>
        <div className="detail-buy"><div className="quantity-control"><button aria-label="Decrease quantity" onClick={()=>changeQuantity(-1)}><Minus/></button><span>{quantity}</span><button aria-label="Increase quantity" onClick={()=>changeQuantity(1)}><Plus/></button></div><button className="cta dark" onClick={()=>{for(let n=0;n<quantity;n++)onAdd(p,size)}}>Add to bag · {p.price===null?'—':new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}).format(p.price*quantity)} <ArrowRight/></button></div>
        <button className="wish-detail" onClick={onWish}><Heart fill={wished?'currentColor':'none'}/>{wished?'Saved to wishlist':'Save to wishlist'}</button>
        <div className="detail-promises"><article><b>Delivery</b><span>Sample delivery options at checkout</span></article><article><b>Details</b><span>{p.category} · {p.colour}</span></article><article><b>Fit note</b><span>See our approximate <button onClick={()=>onNavigate('/size-guide')}>size guide</button></span></article></div>
        <p className="demo-note">Product details shown for collection review. Confirm fabric composition and final specifications with ELVAR before launch.</p>
      </div>
    </div>
    <section className="related"><div className="section-title"><div><small>COMPLETE THE LOOK</small><h2>From the {p.gender.toLowerCase()} edit</h2></div><button onClick={()=>onNavigate(p.gender==='Women'?'/women':'/men')}>Explore collection <ArrowRight/></button></div><div className="product-grid">{related.map(item=><ProductCard key={item.id} product={item} wished={wishlist.includes(item.id)} onWish={()=>onToggleWishlist(item.id)} onAdd={()=>onAdd(item,item.sizes[0])} onOpen={()=>onNavigate(`/product/${item.id}`)}/>)}</div></section>
  </main>
}
