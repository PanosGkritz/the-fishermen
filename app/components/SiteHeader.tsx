'use client'

import Link from 'next/link'
import { useState } from 'react'

import { navigation } from './navigation'

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <header
      className="relative z-50 bg-navy text-chalk"
      onKeyDown={(event) => {
        if (event.key === 'Escape') closeMenu()
      }}
    >
      <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-6 px-5 py-4 md:px-10 lg:px-14 lg:py-5">
        <Link href="/" onClick={closeMenu} className="shrink-0">
          <img
            src="/logo.webp"
            alt="The Fishermen, αρχική"
            width={800}
            height={164}
            className="h-auto w-[196px] lg:w-[270px]"
          />
        </Link>

        <nav aria-label="Κύριο μενού" className="hidden gap-8 font-medium lg:flex">
          {navigation.map((item) => (
            <div key={item.href} className="group relative">
              <Link
                href={item.href}
                className="block py-3 underline-offset-[6px] hover:underline"
              >
                {item.label}
              </Link>

              {item.children && (
                <div className="invisible absolute -left-5 top-full min-w-56 rounded bg-raised py-2 opacity-0 transition-opacity duration-150 group-hover:visible group-hover:opacity-100 group-has-[:focus-visible]:visible group-has-[:focus-visible]:opacity-100">
                  {item.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      className="block px-5 py-2.5 text-soft hover:text-chalk hover:underline hover:underline-offset-[6px]"
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          className="min-h-11 rounded-full border border-[#4a5a78] px-[18px] text-[15px] font-medium lg:hidden"
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-menu"
          aria-label="Κύριο μενού"
          className="absolute inset-x-0 top-full h-[calc(100dvh-100%)] overflow-y-auto overscroll-contain border-t border-line bg-navy px-5 pb-10 pt-4 md:px-10 lg:hidden"
        >
          {navigation.map((item) => (
            <div key={item.href} className="border-b border-line py-3 last:border-0">
              <Link
                href={item.href}
                onClick={closeMenu}
                className="block py-1 font-display text-4xl font-extrabold uppercase leading-none"
              >
                {item.label}
              </Link>

              {item.children?.map((child) => (
                <Link
                  key={child.href}
                  href={child.href}
                  onClick={closeMenu}
                  className="block py-2.5 text-[17px] text-soft"
                >
                  {child.label}
                </Link>
              ))}
            </div>
          ))}
        </nav>
      )}
    </header>
  )
}
