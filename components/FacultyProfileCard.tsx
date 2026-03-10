"use client";

import Image from 'next/image'
import Link from 'next/link'
import { Mail } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

interface FacultyProfileCardProps {
  name?: string
  role?: string
  education?: string
  tags?: string[]
  email?: string
  imageSrc?: string
  className?: string
}

export default function FacultyProfileCard({
  name = 'Dr. Maya Thompson',
  role = 'Head of Science Department',
  education = 'Ph.D. in Biology, Stanford University',
  tags = ['STEM', 'Research Mentorship', 'AP Biology'],
  email = 'maya.thompson@greenfieldacademy.edu',
  imageSrc = 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771577357/site-images/team-people/1181738.jpg',
  className = '',
}: Partial<FacultyProfileCardProps>) {
  return (
    <Card className={cn('rounded-2xl border bg-card p-5 shadow-sm', className)}>
      <div className="flex items-center gap-4">
        <Image src={imageSrc} alt={name} width={120} height={120} className="h-20 w-20 rounded-full object-cover" unoptimized />
        <div>
          <h3 className="text-lg font-extrabold text-slate-900">{name}</h3>
          <p className="text-sm font-semibold text-[#3A56C5]">{role}</p>
        </div>
      </div>
      <p className="mt-4 text-sm text-slate-600">{education}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <Badge key={tag} variant="secondary">{tag}</Badge>
        ))}
      </div>
      <Link href={'mailto:' + email} className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#3A56C5]">
        <Mail className="h-4 w-4" /> Contact
      </Link>
    </Card>
  )
}
