'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useSyncExternalStore } from 'react'
import { Toolbar, ToolbarLink } from '@ui-sdk/react/toolbar'
import { useShortcut } from '@ui-sdk/react/shortcuts'
import { useSound } from '@bruceblay/materia-ui'

export const MENU = [
  { href: '/', label: 'Status', hint: 'Summary' },
  { href: '/equip', label: 'Equip', hint: 'Experience' },
  { href: '/materia', label: 'Materia', hint: 'Skills' },
  { href: '/items', label: 'Item', hint: 'Projects' },
  { href: '/journal', label: 'Journal', hint: 'Writing' },
  { href: '/config', label: 'Config', hint: 'Settings' },
  { href: '/save', label: 'Save', hint: 'Contact' },
] as const

const WIDE = '(min-width: 901px)'

function subscribeWide(onChange: () => void) {
  const query = window.matchMedia(WIDE)
  query.addEventListener('change', onChange)
  return () => query.removeEventListener('change', onChange)
}

function useWide() {
  return useSyncExternalStore(subscribeWide, () => window.matchMedia(WIDE).matches, () => true)
}

function scrollContent(by: number) {
  const main = document.getElementById('content')
  main?.scrollBy({ top: by * main.clientHeight * 0.8, behavior: 'smooth' })
}

export function MenuNav() {
  const pathname = usePathname()
  const { play } = useSound()
  const wide = useWide()
  const navRef = useRef<HTMLElement>(null)

  const focusCurrent = () => {
    const current = navRef.current?.querySelector<HTMLElement>('[aria-current="page"]')
    current?.focus()
  }

  // Arrow keys and Escape with nothing focused jump to the menu, like picking up a controller.
  useShortcut('arrowdown arrowup arrowleft arrowright', focusCurrent, {
    when: () => !navRef.current?.contains(document.activeElement),
    allowInInput: false,
  })
  useShortcut('escape', () => {
    focusCurrent()
    play('cancel')
  })
  useShortcut('pagedown', () => scrollContent(1), { allowInInput: false })
  useShortcut('pageup', () => scrollContent(-1), { allowInInput: false })

  useEffect(() => {
    document.getElementById('content')?.scrollTo({ top: 0 })
  }, [pathname])

  return (
    <nav aria-label="Main menu" className="menu-nav" ref={navRef}>
      <Toolbar aria-label="Main menu" orientation={wide ? 'vertical' : 'horizontal'} className="menu-toolbar">
        {MENU.map((item) => {
          const active = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href)
          return (
            <ToolbarLink
              key={item.href}
              render={<Link href={item.href} />}
              className="mako-list-item menu-link"
              aria-current={active ? 'page' : undefined}
              data-current={active ? '' : undefined}
              onMouseEnter={() => play('cursor')}
              onFocus={(event) => {
                if (event.currentTarget.matches(':focus-visible')) play('cursor')
              }}
              onClick={() => play('confirm')}
            >
              <span>{item.label}</span>
              <span className="menu-hint">{item.hint}</span>
            </ToolbarLink>
          )
        })}
      </Toolbar>
    </nav>
  )
}
