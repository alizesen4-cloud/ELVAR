import { useEffect, useState } from 'react'
import type { Product } from './products'

type ImageStatus = 'loading' | 'ready' | 'failed'

/** A file path alone is not evidence that a model photograph is usable. */
export function useModelImage(src: string | null) {
  const [result, setResult] = useState<{ src: string; status: ImageStatus } | null>(null)

  useEffect(() => {
    if (!src) return
    let cancelled = false
    const image = new Image()
    const finish = (status: ImageStatus) => {
      if (!cancelled) setResult({ src, status })
    }
    image.onload = () => finish(image.naturalWidth > 0 ? 'ready' : 'failed')
    image.onerror = () => finish('failed')
    image.src = src
    if (image.complete && image.naturalWidth > 0) finish('ready')
    return () => {
      cancelled = true
      image.onload = null
      image.onerror = null
    }
  }, [src])

  const status: 'missing' | ImageStatus = !src ? 'missing' : result?.src === src ? result.status : 'loading'
  return {
    status,
    available: status === 'ready',
    markFailed: () => { if (src) setResult({ src, status: 'failed' }) },
  }
}

/** Use only the original reference and its exact, approved mapped model image. */
export function getProductGallery(product: Product, modelAvailable: boolean) {
  return [...new Set([
    product.productImage,
    ...(modelAvailable && product.modelImage ? [product.modelImage] : []),
  ])]
}

export function modelImageLabel(status: 'missing' | ImageStatus) {
  return status === 'loading' ? 'Loading model-worn view' : 'Awaiting correct model-worn image'
}
