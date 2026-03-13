import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

// ─── Data ───────────────────────────────────────────────────────────────────

const TABS = [
  {
    id: 'brows',
    label: 'Brows & Lashes',
    title: 'Brows & Natural Lashes',
    technician: null,
    description: (
      <>
        Available with both Hannah and Libby.{' '}
        <a href="#contact" className="text-blushDark underline underline-offset-2">
          Book via That Time
        </a>
        .
      </>
    ),
    categories: [
      {
        title: 'Brow Treatments',
        items: [
          { name: 'Brow Wax & Tidy', price: '£12' },
          { name: 'Brow Tint', price: '£10' },
          { name: 'Brow Wax & Tint', price: '£18' },
          { name: 'Brow Lamination', price: '£35' },
          { name: 'Brow Lamination & Tint', price: '£38' },
        ],
      },
      {
        title: 'Lash Treatments',
        items: [
          { name: 'Lash Tint', price: '£15' },
          { name: 'Lash Lift (Korean Technique)', price: '£40' },
          { name: 'Lash Lift & Tint', price: '£45' },
        ],
      },
    ],
    footer: (
      <a
        href="https://that-time.co.uk/lovehannah"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block bg-blush hover:bg-blushDark text-charcoal font-semibold px-8 py-3 rounded-full text-sm tracking-widest uppercase transition-colors"
      >
        Book Now
      </a>
    ),
  },
  {
    id: 'pmu',
    label: 'Permanent Makeup',
    title: 'Permanent Makeup',
    technician: 'Hannah',
    description:
      'All permanent makeup procedures include an initial consultation and patch test. Top-up sessions are required 4–8 weeks after the initial appointment.',
    categories: [
      {
        title: 'Brows',
        items: [
          { name: 'Microblading', desc: 'Hair stroke technique for a natural brow', price: '£280' },
          { name: 'Microblading Top-up', price: '£100' },
          { name: 'Combination Brows', desc: 'Microblading + shading for a fuller look', price: '£300' },
          { name: 'Combination Brows Top-up', price: '£120' },
        ],
      },
      {
        title: 'Lips',
        items: [
          { name: 'Velvet Lips', desc: 'Soft, natural lip colour enhancement', price: '£280' },
          { name: 'Velvet Lips Top-up', price: '£100' },
          { name: 'Ombré Lips', desc: 'Gradient effect for a bold, defined look', price: '£320' },
          { name: 'Ombré Lips Top-up', price: '£120' },
        ],
      },
      {
        title: 'Eyes & Accents',
        items: [
          { name: 'Lash Liner', price: '£200' },
          { name: 'Lash Liner Top-up', price: '£80' },
          { name: 'Faux Freckles', price: '£250' },
          { name: 'Faux Freckles Top-up', price: '£80' },
        ],
      },
    ],
    footer: (
      <>
        <p className="text-xs text-muted font-light mb-4">
          *A £50 consultation deposit is required to secure your appointment. This is deducted from
          your treatment cost.
        </p>
        <a
          href="https://that-time.co.uk/lovehannah"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-blush hover:bg-blushDark text-charcoal font-semibold px-8 py-3 rounded-full text-sm tracking-widest uppercase transition-colors"
        >
          Book with Hannah
        </a>
      </>
    ),
  },
  {
    id: 'lashes',
    label: 'Lash Extensions',
    title: 'Lash Extensions & Infills',
    technician: 'Libby',
    description:
      'All lash sets are tailored to your eye shape and desired look. Infills recommended every 2–3 weeks to maintain volume.',
    categories: [
      {
        title: 'Full Sets',
        items: [
          { name: 'Classic Full Set', desc: 'One lash extension per natural lash — natural & defined', price: '£45' },
          { name: 'Angel Lashes Full Set', desc: 'Wispy, feminine effect for a soft look', price: '£50' },
          { name: 'Hybrid Full Set', desc: 'Mix of classic and volume — textured & full', price: '£52' },
          { name: 'Russian Volume Full Set', desc: 'Fan of 3–6 ultra-fine extensions per natural lash', price: '£55' },
          { name: 'Mega Volume Full Set', desc: 'Maximum fullness and drama', price: '£60' },
          { name: 'Foxy Lashes Full Set', desc: 'Elongated outer corners for a seductive lift', price: '£60' },
        ],
      },
      {
        title: 'Infills & Removals',
        items: [
          { name: '2-Week Infill', price: 'From £30' },
          { name: '3-Week Infill', price: 'From £40' },
          { name: 'Lash Removal', price: '£15' },
        ],
      },
    ],
    footer: (
      <a
        href="https://that-time.co.uk/lovehannah"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block bg-blush hover:bg-blushDark text-charcoal font-semibold px-8 py-3 rounded-full text-sm tracking-widest uppercase transition-colors"
      >
        Book with Libby
      </a>
    ),
  },
  {
    id: 'laser',
    label: 'Laser & Skin',
    title: 'Laser Removal & Skin',
    technician: 'Hannah',
    description:
      'Advanced skin treatments to remove unwanted pigment or skin imperfections. A free consultation is recommended prior to booking.',
    categories: [
      {
        title: 'Laser Tattoo & PMU Removal',
        items: [
          { name: 'Small Tattoo Removal', desc: 'Per session — up to 5cm²', price: '£60' },
          { name: 'Medium Tattoo Removal', desc: 'Per session — up to 15cm²', price: '£90' },
          { name: 'Large Tattoo Removal', desc: 'Per session — priced on consultation', price: 'From £120' },
          { name: 'PMU Removal (Brows / Lips / Liner)', desc: 'Per session — fade or full removal', price: '£80' },
        ],
      },
      {
        title: 'Cryopen Skin Treatments',
        items: [
          { name: 'Cryopen — 1 Skin Tag / Lesion', desc: 'Precise, non-invasive freezing treatment', price: 'From £35' },
          { name: 'Cryopen — Additional Tags (same session)', price: '£15 each' },
        ],
      },
    ],
    footer: (
      <>
        <p className="text-xs text-muted font-light mb-4">
          *Multiple sessions may be required for complete removal. Pricing confirmed at consultation.
        </p>
        <a
          href="https://that-time.co.uk/lovehannah"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-blush hover:bg-blushDark text-charcoal font-semibold px-8 py-3 rounded-full text-sm tracking-widest uppercase transition-colors"
        >
          Book with Hannah
        </a>
      </>
    ),
  },
  {
    id: 'body',
    label: 'Body & Tanning',
    title: 'Body & Tanning',
    technician: 'Libby',
    description:
      'Smooth, flawless skin and a bronzed glow — tailored to you. Standard waxing can be booked via That Time; Spray Tans are booked directly with Libby.',
    categories: [
      {
        title: 'Waxing',
        items: [
          { name: 'Upper Lip Wax', price: '£12' },
          { name: 'Underarm Wax', price: '£14' },
          { name: 'Bikini Wax', price: '£18' },
          { name: 'Brazilian Wax', price: '£25' },
          { name: 'Half Leg Wax', price: '£20' },
          { name: 'Full Leg Wax', price: '£30' },
        ],
      },
      {
        title: 'Spray Tanning',
        items: [
          { name: 'Individual Spray Tan', price: '£30' },
          { name: 'Group Spray Tan (up to 4)', desc: 'Great for events, nights out & holidays', price: '£100' },
          { name: 'Hen Party Package (up to 6)', desc: 'The ultimate pre-party glow-up', price: '£180' },
        ],
      },
    ],
    footer: (
      <>
        <div className="bg-blush/10 border border-blush/30 rounded-xl p-5 mb-6">
          <p className="text-sm font-semibold text-charcoal mb-1">Spray Tan Bookings</p>
          <p className="text-sm text-muted font-light">
            Spray tans are booked exclusively via Instagram DM. Message Libby directly to check
            availability and secure your spot.
          </p>
          <a
            href="https://www.instagram.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-3 text-sm font-semibold text-blushDark hover:underline"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
            </svg>
            DM @Lbeautiesx to Book
          </a>
        </div>
        <a
          href="https://that-time.co.uk/lovehannah"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-blush hover:bg-blushDark text-charcoal font-semibold px-8 py-3 rounded-full text-sm tracking-widest uppercase transition-colors"
        >
          Book Waxing via That Time
        </a>
      </>
    ),
  },
]

// ─── Sub-components ──────────────────────────────────────────────────────────

function PriceRow({ name, desc, price }) {
  return (
    <div className="flex justify-between items-center py-3.5 border-b border-[#ede8e3] last:border-0">
      <div>
        <span className="text-sm font-medium">{name}</span>
        {desc && <p className="text-xs text-muted font-light">{desc}</p>}
      </div>
      <span className="text-sm font-semibold text-blushDark shrink-0 ml-4">{price}</span>
    </div>
  )
}

function PriceCategory({ title, items }) {
  return (
    <div className="mb-8">
      <p className="text-xs font-semibold tracking-widest uppercase text-blush mb-4">{title}</p>
      <div>
        {items.map((item) => (
          <PriceRow key={item.name} {...item} />
        ))}
      </div>
    </div>
  )
}

// ─── Main Component ──────────────────────────────────────────────────────────

export default function Services() {
  const [activeId, setActiveId] = useState('brows')
  const activeTab = TABS.find((t) => t.id === activeId)

  return (
    <section id="services" className="py-24 md:py-32 px-6 bg-cream">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="text-center mb-14"
        >
          <p className="font-script text-blush text-3xl mb-3">What We Offer</p>
          <h2 className="font-serif text-3xl md:text-4xl font-bold uppercase tracking-widest mb-4">
            Services &amp; Pricing
          </h2>
          <div className="w-[60px] h-px bg-blush mx-auto mb-6" />
          <p className="text-muted font-light max-w-lg mx-auto text-sm">
            Select a category below to explore treatments and transparent pricing.
          </p>
        </motion.div>

        {/* Tab Buttons */}
        <div className="flex flex-wrap gap-2 justify-center mb-10" role="tablist">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              role="tab"
              aria-selected={activeId === tab.id}
              onClick={() => setActiveId(tab.id)}
              className={`text-xs font-semibold tracking-wider uppercase px-4 py-2.5 rounded-full border border-blush transition-all duration-200 hover:bg-blush hover:text-charcoal ${
                activeId === tab.id
                  ? 'bg-blush text-charcoal'
                  : 'text-muted'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeId}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="p-8 md:p-10"
            >
              {/* Header */}
              <div className="flex items-center gap-3 mb-2">
                <h3 className="font-serif text-xl font-bold">{activeTab.title}</h3>
                {activeTab.technician && (
                  <Badge>{activeTab.technician}</Badge>
                )}
              </div>
              <p className="text-muted text-sm font-light mb-8">{activeTab.description}</p>

              {/* Price categories */}
              {activeTab.categories.map((cat) => (
                <PriceCategory key={cat.title} {...cat} />
              ))}

              {/* Footer CTA */}
              <div className="mt-8 pt-6 border-t border-gray-100">{activeTab.footer}</div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
