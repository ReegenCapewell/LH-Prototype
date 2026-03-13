import { motion } from 'motion/react'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: 'easeOut' },
})

export default function Hero() {
  return (
    <section
      id="home"
      className="relative h-screen min-h-[600px] flex items-center justify-center text-white overflow-hidden"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1920&q=80')",
        }}
      />
      {/* Overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to bottom, rgba(26,26,26,0.45) 0%, rgba(26,26,26,0.2) 60%, rgba(26,26,26,0.5) 100%)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
        <motion.p
          {...fadeUp(0.2)}
          className="font-script text-blush text-3xl md:text-5xl mb-2 opacity-90"
        >
          Love Hannah
        </motion.p>

        <motion.h1
          {...fadeUp(0.4)}
          className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold uppercase tracking-widest mb-6 leading-tight"
        >
          Enhance Your
          <br />
          Natural Beauty.
        </motion.h1>

        <motion.p
          {...fadeUp(0.6)}
          className="text-base md:text-lg font-light tracking-wide text-white/85 mb-10 max-w-xl mx-auto leading-relaxed"
        >
          Bespoke Permanent Makeup, Premium Lashes &amp; Aesthetics
          <br className="hidden sm:block" />
          in the heart of Uttoxeter.
        </motion.p>

        <motion.div {...fadeUp(0.8)}>
          <a
            href="https://that-time.co.uk/lovehannah"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-blush hover:bg-blushDark text-charcoal font-semibold px-10 py-4 rounded-full tracking-widest uppercase text-sm transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
          >
            Book Your Appointment
          </a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
      >
        <svg
          className="w-6 h-6 text-white/60"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </motion.div>
    </section>
  )
}
