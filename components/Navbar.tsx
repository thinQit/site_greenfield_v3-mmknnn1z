'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Menu, X, GraduationCap } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface NavLink {
  label: string
  href: string
}

interface NavbarProps {
  logoText?: string
  links?: NavLink[]
  ctaText?: string
  ctaHref?: string
  className?: string
}

export default function Navbar({
  logoText = 'Greenfield Academy',
  links = [
    { label: 'Programs', href: '#programs' },
    { label: 'Faculty', href: '#faculty' },
    { label: 'Curriculum', href: '#curriculum' },
    { label: 'Events', href: '#events' },
    { label: 'Parent Portal', href: '#portal' },
  ],
  ctaText = 'Admissions',
  ctaHref = '#admissions',
  className = '',
}: Partial<NavbarProps>) {
  const [open, setOpen] = useState(false)

  return (
    <header className={cn('sticky top-0 z-50 border-b bg-white/95 backdrop-blur', className)}>
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2">
          <div className="rounded-xl bg-[#3A56C5] p-2 text-white">
            <GraduationCap className="h-5 w-5" />
          </div>
          <span className="text-lg font-extrabold tracking-tight text-[#1f2d5c]">{logoText}</span>
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <Link key={link.label} href={link.href} className="text-sm font-semibold text-slate-700 transition hover:text-[#3A56C5]">
              {link.label}
            </Link>
          ))}
          <Button asChild className="rounded-xl bg-[#FFC857] px-5 py-2.5 font-bold text-slate-900 hover:bg-[#f4bc45]">
            <Link href={ctaHref}>{ctaText}</Link>
          </Button>
        </div>

        <button
          className="rounded-lg p-2 text-slate-700 md:hidden"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      <div className={cn('border-t bg-white md:hidden', open ? 'block' : 'hidden')}>
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4">
          {links.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="rounded-lg px-2 py-2 font-semibold text-slate-700 hover:bg-slate-50"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Button asChild className="rounded-xl bg-[#FFC857] font-bold text-slate-900 hover:bg-[#f4bc45]">
            <Link href={ctaHref} onClick={() => setOpen(false)}>
              {ctaText}
            </Link>
          </Button>
        </div>
      </div>
    </header>
  )
}
