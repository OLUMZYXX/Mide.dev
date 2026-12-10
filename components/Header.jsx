'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { profile } from '@/lib/data'

const links = [
  { label: 'Work', href: '/#work', id: 'work' },
  { label: 'About', href: '/#about', id: 'about' },
  { label: 'Experience', href: '/#experience', id: 'experience' },
  { label: 'Resume', href: '/resume' },
]

const HEADER_OFFSET = 64

function scrollToId(id) {
  const el = document.getElementById(id)
  if (!el) return false
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const top = el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET + 1
  window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' })
  return true
}

export default function Header() {
  const pathname = usePathname()
  const [active, setActive] = useState('')
  const [scrolled, setScrolled] = useState(false)
  const menuRef = useRef(null)

  // Highlight the section currently on screen (home page only).
  useEffect(() => {
    if (pathname !== '/') return setActive('')
    const ids = ['work', 'about', 'experience', 'contact']
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) setActive(visible[0].target.id)
        else if (window.scrollY < 200) setActive('')
      },
      { rootMargin: `-${HEADER_OFFSET + 8}px 0px -55% 0px` },
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [pathname])

  // Border + shadow once the page is scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Arriving from another page with a #hash: scroll there smoothly.
  useEffect(() => {
    if (pathname !== '/' || !window.location.hash) return
    const id = window.location.hash.slice(1)
    const t = setTimeout(() => scrollToId(id), 60)
    return () => clearTimeout(t)
  }, [pathname])

  // Close the mobile menu on Escape or a click outside it.
  useEffect(() => {
    const close = (e) => {
      const menu = menuRef.current
      if (!menu?.open) return
      if (e.type === 'keydown' ? e.key === 'Escape' : !menu.contains(e.target)) menu.open = false
    }
    document.addEventListener('keydown', close)
    document.addEventListener('click', close)
    return () => {
      document.removeEventListener('keydown', close)
      document.removeEventListener('click', close)
    }
  }, [])

  const onNav = (e, link) => {
    if (menuRef.current) menuRef.current.open = false
    if (link.id && pathname === '/' && scrollToId(link.id)) {
      e.preventDefault()
      window.history.pushState(null, '', `#${link.id}`)
      setActive(link.id)
    }
  }

  const onHome = (e) => {
    if (menuRef.current) menuRef.current.open = false
    if (pathname === '/') {
      e.preventDefault()
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
      window.history.pushState(null, '', '/')
    }
  }

  const isActive = (l) => (l.id ? active === l.id : pathname === l.href)

  return (
    <header
      className={`no-print sticky top-0 z-40 bg-white/90 backdrop-blur transition-shadow ${
        scrolled ? 'border-b border-gray-200 shadow-sm' : 'border-b border-transparent'
      }`}
    >
      <div className='container flex h-16 items-center justify-between'>
        <Link href='/' onClick={onHome} className='flex items-center gap-2.5'>
          <Image src='/img/me/headshot.jpg' alt='' width={32} height={32} className='h-8 w-8 rounded-full object-cover' />
          <span className='font-semibold'>{profile.name}</span>
        </Link>

        <nav aria-label='Main' className='hidden items-center gap-1 md:flex'>
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={(e) => onNav(e, l)}
              aria-current={isActive(l) ? 'true' : undefined}
              className={`rounded-md px-3 py-2 text-sm transition-colors ${
                isActive(l) ? 'bg-gray-100 font-medium text-gray-900' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              {l.label}
            </Link>
          ))}
          <Link
            href='/#contact'
            onClick={(e) => onNav(e, { id: 'contact' })}
            className='btn-dark ml-3 py-2'
          >
            Get in touch
          </Link>
        </nav>

        {/* Mobile menu: a <details> element, so it still opens without JavaScript. */}
        <details ref={menuRef} className='group md:hidden'>
          <summary
            aria-label='Open menu'
            className='flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-lg border border-gray-200 [&::-webkit-details-marker]:hidden'
          >
            <span className='relative block h-3.5 w-5' aria-hidden='true'>
              <span className='absolute left-0 top-0 h-0.5 w-5 rounded bg-gray-900 transition-transform group-open:translate-y-[6px] group-open:rotate-45' />
              <span className='absolute left-0 top-[6px] h-0.5 w-5 rounded bg-gray-900 transition-opacity group-open:opacity-0' />
              <span className='absolute left-0 top-3 h-0.5 w-5 rounded bg-gray-900 transition-transform group-open:-translate-y-[6px] group-open:-rotate-45' />
            </span>
          </summary>
          <nav
            aria-label='Mobile'
            className='absolute inset-x-0 top-16 border-b border-gray-200 bg-white px-5 pb-6 pt-2 shadow-lg'
          >
            <ul>
              {links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    onClick={(e) => onNav(e, l)}
                    aria-current={isActive(l) ? 'true' : undefined}
                    className={`block border-b border-gray-100 py-3.5 text-base ${isActive(l) ? 'font-semibold text-gray-900' : 'text-gray-700'}`}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link href='/#contact' onClick={(e) => onNav(e, { id: 'contact' })} className='btn-dark mt-5 w-full py-3'>
              Get in touch
            </Link>
          </nav>
        </details>
      </div>
    </header>
  )
}
