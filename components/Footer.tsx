"use client";

import Link from 'next/link'
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react'
import { Separator } from '@/components/ui/separator'
import { cn } from '@/lib/utils'

interface FooterProps {
  schoolName?: string
  address?: string
  phone?: string
  email?: string
  className?: string
}

export default function Footer({
  schoolName = 'Greenfield Academy',
  address = '245 Learning Lane, Brookhaven, CA 90210',
  phone = '(555) 123-9811',
  email = 'hello@greenfieldacademy.edu',
  className = '',
}: Partial<FooterProps>) {
  return (
    <footer className={cn('bg-[#1f2d5c] text-white', className)}>
      <div className="mx-auto max-w-7xl px-4 py-16 md:px-6">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="space-y-4">
            <h3 className="text-xl font-extrabold">{schoolName}</h3>
            <p className="text-sm text-white/80">A welcoming K–12 community focused on curiosity, character, and academic excellence.</p>
            <div className="space-y-2 text-sm text-white/90">
              <p className="flex items-center gap-2"><MapPin className="h-4 w-4" />{address}</p>
              <p className="flex items-center gap-2"><Phone className="h-4 w-4" />{phone}</p>
              <p className="flex items-center gap-2"><Mail className="h-4 w-4" />{email}</p>
            </div>
          </div>

          <div>
            <h4 className="mb-3 font-bold">Quick Links</h4>
            <ul className="space-y-2 text-sm text-white/85">
              <li><Link href="#programs">Academic Programs</Link></li>
              <li><Link href="#admissions">Admissions</Link></li>
              <li><Link href="#faculty">Faculty</Link></li>
              <li><Link href="#events">Events Calendar</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 font-bold">Parent Resources</h4>
            <ul className="space-y-2 text-sm text-white/85">
              <li><Link href="#portal">Parent Portal</Link></li>
              <li><Link href="#tuition">Tuition & Aid</Link></li>
              <li><Link href="#transportation">Transportation</Link></li>
              <li><Link href="#lunch">Lunch Menu</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 font-bold">Connect</h4>
            <div className="flex gap-3">
              <Link href="#" aria-label="Facebook" className="rounded-lg bg-white/10 p-2 hover:bg-white/20"><Facebook className="h-4 w-4" /></Link>
              <Link href="#" aria-label="Instagram" className="rounded-lg bg-white/10 p-2 hover:bg-white/20"><Instagram className="h-4 w-4" /></Link>
              <Link href="#" aria-label="LinkedIn" className="rounded-lg bg-white/10 p-2 hover:bg-white/20"><Linkedin className="h-4 w-4" /></Link>
            </div>
          </div>
        </div>

        <Separator className="my-8 bg-white/20" />

        <div className="flex flex-col justify-between gap-3 text-sm text-white/75 md:flex-row">
          <p>© {new Date().getFullYear()} {schoolName}. All rights reserved.</p>
          <div className="flex gap-5">
            <Link href="#">Privacy Policy</Link>
            <Link href="#">Terms</Link>
            <Link href="#">Accessibility</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
