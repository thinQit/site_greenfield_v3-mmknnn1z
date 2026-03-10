'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'
import { X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface GalleryItem {
  src: string
  alt: string
  category: string
}

interface GalleryGridProps {
  items?: GalleryItem[]
  className?: string
}

export default function GalleryGrid({
  items = [
    { src: 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771577425/site-images/education/18395403.jpg', alt: 'Students in classroom', category: 'Academics' },
    { src: 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771577445/site-images/education/12125964.jpg', alt: 'Campus activity', category: 'Campus Life' },
    { src: 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771577430/site-images/education/256395.jpg', alt: 'Science experiment', category: 'STEM' },
  ],
  className = '',
}: Partial<GalleryGridProps>) {
  const [activeCategory, setActiveCategory] = useState('All')
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const categories = ['All', ...Array.from(new Set(items.map((i) => i.category)))]
  const filtered = activeCategory === 'All' ? items : items.filter((i) => i.category === activeCategory)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (activeIndex === null) return
      if (e.key === 'Escape') setActiveIndex(null)
      if (e.key === 'ArrowRight') setActiveIndex((v) => (v === null ? 0 : (v + 1) % filtered.length))
      if (e.key === 'ArrowLeft') setActiveIndex((v) => (v === null ? 0 : (v - 1 + filtered.length) % filtered.length))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [activeIndex, filtered.length])

  return (
    <div className={cn('space-y-5', className)}>
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <Button key={cat} variant={cat === activeCategory ? 'default' : 'outline'} className={cat === activeCategory ? 'bg-[#3A56C5]' : ''} onClick={() => setActiveCategory(cat)}>
            {cat}
          </Button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item, index) => (
          <button key={item.src} className="overflow-hidden rounded-2xl border" onClick={() => setActiveIndex(index)}>
            <Image src={item.src} alt={item.alt} width={1200} height={800} className="h-56 w-full object-cover transition hover:scale-105" unoptimized />
          </button>
        ))}
      </div>

      {activeIndex !== null ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
          <button className="absolute right-4 top-4 text-white" onClick={() => setActiveIndex(null)}><X className="h-7 w-7" /></button>
          <Image src={filtered[activeIndex].src} alt={filtered[activeIndex].alt} width={1200} height={800} className="max-h-[85vh] w-auto rounded-xl object-contain" unoptimized />
        </div>
      ) : null}
    </div>
  )
}
