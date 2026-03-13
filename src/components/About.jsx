import { motion } from 'motion/react'

const fadeUpView = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.7, ease: 'easeOut' },
}

const features = [
  {
    label: 'Premium Results',
    sub: 'Exceptional quality in every treatment',
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z"
      />
    ),
  },
  {
    label: 'Bespoke Care',
    sub: 'Tailored to your unique beauty',
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918"
      />
    ),
  },
  {
    label: 'Safe & Certified',
    sub: 'Fully trained, insured professionals',
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z"
      />
    ),
  },
]

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 px-6 bg-cream">
      <div className="max-w-3xl mx-auto text-center">
        <motion.div {...fadeUpView}>
          <p className="font-script text-blush text-3xl mb-3">Our Story</p>
          <h2 className="font-serif text-3xl md:text-4xl font-bold uppercase tracking-widest mb-6">
            About Us
          </h2>
          <div className="w-[60px] h-px bg-blush mx-auto mb-8" />
          <p className="text-muted leading-relaxed text-base md:text-lg font-light">
            Welcome to Love Hannah, where artistry meets precision. We are dedicated to providing
            premium aesthetic treatments in a relaxing, safe, and welcoming environment. Whether you
            are looking for flawless permanent makeup, bespoke lash extensions, or advanced laser
            treatments, our specialists are here to bring your vision to life and enhance your
            everyday confidence.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
          {features.map((f, i) => (
            <motion.div
              key={f.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: i * 0.15, ease: 'easeOut' }}
              className="flex flex-col items-center gap-2"
            >
              <span className="text-blush">
                <svg
                  className="w-8 h-8"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  viewBox="0 0 24 24"
                >
                  {f.icon}
                </svg>
              </span>
              <p className="font-serif font-bold text-lg">{f.label}</p>
              <p className="text-muted text-sm font-light">{f.sub}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
