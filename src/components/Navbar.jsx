import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, ShoppingBag, X, Phone } from 'lucide-react'
import { BrandLockup } from './BrandMark'
import { NAV_LINKS, CONTACT } from '../data/site'
import { useCart } from '../context/CartContext'
import ThemeToggle from './ThemeToggle'
import { useTheme } from '../context/ThemeContext'
import { classNames } from '../lib/format'
import { Button } from './ui'

/**
 * The maison header, after Pierre Hermé: navigation in small spaced capitals
 * on the left, the logo centred, the basket and the one call to action on the
 * right. On a phone it becomes menu · logo · basket. No pills, no circles —
 * plain icons and type, and a single hairline once the page scrolls.
 */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { count, openCart } = useCart()
  const { isBright } = useTheme()
  const { pathname } = useLocation()

  /* Over the hero the bar is transparent; under the chocolate theme the hero
     is dark footage, so the ink turns light there. */
  const overHero = pathname === '/' && !scrolled
  const heroDark = overHero && !isBright
  const ink = heroDark ? '#FAF3EA' : 'var(--color-espresso)'
  const accent = heroDark ? '#E9C08F' : 'var(--color-caramel)'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const linkTone = heroDark ? 'text-white/80 hover:text-white' : 'text-cocoa/80 hover:text-espresso'
  const iconTone = heroDark ? 'text-white hover:opacity-70' : 'text-espresso hover:opacity-60'

  return (
    <>
      <header
        className={classNames(
          'fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
          overHero ? 'bg-transparent py-4' : 'border-b border-espresso/10 bg-cream/95 py-2 backdrop-blur-md',
        )}
      >
        <nav
          className="container-x grid grid-cols-[1fr_auto_1fr] items-center gap-4"
          aria-label="Main"
        >
          {/* ------------------------------------------------ left */}
          <div className="flex items-center">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className={classNames('-ml-2 flex h-11 w-11 items-center justify-center transition-opacity lg:hidden', iconTone)}
              aria-label="Open menu"
            >
              <Menu size={20} strokeWidth={1.4} />
            </button>

            <ul className="hidden items-center gap-7 lg:flex xl:gap-9">
              {NAV_LINKS.map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    className={({ isActive }) =>
                      classNames(
                        'eyebrow relative py-2 text-[0.66rem] transition-colors duration-300',
                        linkTone,
                        isActive && (heroDark ? '!text-white' : '!text-espresso'),
                      )
                    }
                  >
                    {({ isActive }) => (
                      <>
                        {link.label}
                        {isActive && (
                          <motion.span
                            layoutId="nav-active"
                            className="absolute inset-x-0 -bottom-0.5 h-px"
                            style={{ background: accent }}
                            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                          />
                        )}
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          {/* ---------------------------------------------- centre */}
          <Link to="/" className="flex justify-center" aria-label="Dussa BakeLab — home">
            <BrandLockup
              markClass="h-10 w-10 md:h-11 md:w-11"
              wordClass="text-[0.72rem] sm:text-[0.86rem]"
              tone={ink}
              accent={accent}
            />
          </Link>

          {/* ----------------------------------------------- right */}
          <div className="flex items-center justify-end gap-1 sm:gap-3">
            <a
              href={CONTACT.phoneHref}
              className={classNames('eyebrow hidden items-center gap-2 text-[0.64rem] transition-colors 2xl:inline-flex', linkTone)}
            >
              <Phone size={13} strokeWidth={1.6} />
              {CONTACT.phoneDisplay}
            </a>

            <ThemeToggle onDark={heroDark} className="hidden sm:flex" />

            <button
              type="button"
              onClick={openCart}
              className={classNames('relative -mr-2 flex h-11 w-11 items-center justify-center transition-opacity md:mr-0', iconTone)}
              aria-label={`Open order basket, ${count} item${count === 1 ? '' : 's'}`}
            >
              <ShoppingBag size={19} strokeWidth={1.4} />
              <AnimatePresence>
                {count > 0 && (
                  <motion.span
                    key={count}
                    initial={{ scale: 0.4, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.4, opacity: 0 }}
                    className="absolute right-0.5 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 text-[0.6rem] font-semibold text-accent-contrast"
                  >
                    {count}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            {/* Wrapped rather than given `hidden` directly: the button's own
                `inline-flex` would otherwise fight the display utility. */}
            <span className="hidden md:block">
              <Button
                to="/order"
                size="sm"
                variant={heroDark ? 'outlineLight' : 'primary'}
                className={heroDark ? '!border-white/60 !text-white hover:!bg-white hover:!text-espresso' : ''}
              >
                Order now
              </Button>
            </span>
          </div>
        </nav>
      </header>

      {/* ------------------------------------------------- the drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-[60] lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div
              className="absolute inset-0 bg-black/55"
              onClick={() => setMenuOpen(false)}
              aria-hidden="true"
            />
            <motion.div
              className="absolute inset-y-0 left-0 flex w-[min(24rem,90vw)] flex-col bg-cream"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 36 }}
            >
              <div className="flex items-center justify-between border-b border-espresso/10 px-6 py-4">
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  className="-ml-2 flex h-11 w-11 items-center justify-center text-espresso"
                  aria-label="Close menu"
                >
                  <X size={20} strokeWidth={1.4} />
                </button>
                <BrandLockup wordClass="text-[0.8rem]" tone="var(--color-espresso)" accent="var(--color-caramel)" />
                <span className="w-11" aria-hidden="true" />
              </div>

              <ul className="flex-1 overflow-y-auto px-6 py-4">
                {[{ label: 'Home', to: '/' }, ...NAV_LINKS].map((link, i) => (
                  <motion.li
                    key={link.to}
                    initial={{ opacity: 0, x: -18 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.06 + i * 0.05, duration: 0.45 }}
                    className="border-b border-espresso/10"
                  >
                    <NavLink
                      to={link.to}
                      end={link.to === '/'}
                      className={({ isActive }) =>
                        classNames(
                          'block py-4 font-display text-[1.6rem] font-light transition-colors',
                          isActive ? 'text-caramel' : 'text-espresso hover:text-caramel',
                        )
                      }
                    >
                      {link.label}
                    </NavLink>
                  </motion.li>
                ))}
              </ul>

              <div className="space-y-4 border-t border-espresso/10 px-6 py-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="eyebrow text-[0.62rem] text-cocoa/70">Theme</span>
                  <ThemeToggle />
                </div>
                <Button to="/order" className="w-full">
                  Start an order
                </Button>
                <a
                  href={CONTACT.phoneHref}
                  className="eyebrow flex items-center justify-center gap-2 text-[0.64rem] text-cocoa/75"
                >
                  <Phone size={13} strokeWidth={1.6} /> {CONTACT.phoneDisplay}
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
