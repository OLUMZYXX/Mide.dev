import Link from 'next/link'
import { profile } from '@/lib/data'

const links = [
  { label: 'Work', href: '/#work' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Resume', href: '/resume' },
  { label: 'Contact', href: '/#contact' },
]

export default function Header() {
  return (
    <header className='no-print sticky top-0 z-40 border-b border-gray-200 bg-white/90 backdrop-blur'>
      <div className='container flex h-14 items-center justify-between'>
        <Link href='/' className='font-semibold'>
          {profile.name}
        </Link>

        <nav aria-label='Main' className='hidden gap-7 text-sm text-gray-600 md:flex'>
          {links.map((l) => (
            <Link key={l.href} href={l.href} className='hover:text-gray-900'>
              {l.label}
            </Link>
          ))}
        </nav>

        {/* Mobile menu works without JavaScript */}
        <details className='group relative md:hidden'>
          <summary className='cursor-pointer list-none rounded-lg border border-gray-300 px-3 py-1.5 text-sm [&::-webkit-details-marker]:hidden'>
            <span className='group-open:hidden'>Menu</span>
            <span className='hidden group-open:inline'>Close</span>
          </summary>
          <nav aria-label='Mobile' className='absolute right-0 mt-2 w-48 rounded-lg border border-gray-200 bg-white p-1 shadow-lg'>
            {links.map((l) => (
              <Link key={l.href} href={l.href} className='block rounded-md px-3 py-2 text-sm hover:bg-gray-100'>
                {l.label}
              </Link>
            ))}
          </nav>
        </details>
      </div>
    </header>
  )
}
