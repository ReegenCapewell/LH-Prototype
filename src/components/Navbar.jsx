import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'motion/react'

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#team', label: 'The Team' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-cream/95 backdrop-blur-sm ${
        scrolled ? 'shadow-sm' : ''
      }`}
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="#home" className="flex flex-col leading-none group">
            <span className="font-serif text-charcoal text-sm md:text-base font-bold tracking-widest uppercase group-hover:text-blushDark transition-colors">
              Love Hannah
            </span>
            <span className="font-script text-blushDark text-lg md:text-xl -mt-1">
              Permanent Makeup
            </span>
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8 text-xs font-medium tracking-widest uppercase text-muted">
            {NAV_LINKS.slice(0, 4).map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-blushDark transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="https://that-time.co.uk/lovehannah"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-blush text-charcoal px-6 py-2.5 rounded-full hover:bg-blushDark transition-colors font-semibold"
            >
              Book Now
            </a>
          </div>

          {/* Hamburger */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            <motion.span
              className="block w-6 h-0.5 bg-charcoal origin-center"
              animate={menuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.3 }}
            />
            <motion.span
              className="block w-6 h-0.5 bg-charcoal"
              animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
              transition={{ duration: 0.3 }}
            />
            <motion.span
              className="block w-6 h-0.5 bg-charcoal origin-center"
              animate={menuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.3 }}
            />
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
              className="overflow-hidden"
            >
              <div className="flex flex-col gap-4 pb-6 text-xs font-medium tracking-widest uppercase text-muted">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={closeMenu}
                    className="hover:text-blushDark transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href="https://that-time.co.uk/lovehannah"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeMenu}
                  className="bg-blush text-charcoal px-6 py-3 rounded-full text-center hover:bg-blushDark transition-colors font-semibold"
                >
                  Book Now
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  )
}
