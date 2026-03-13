import { motion } from 'motion/react'

const fadeUpView = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-50px' },
  transition: { duration: 0.7, delay, ease: 'easeOut' },
})

const InstagramIcon = () => (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
  </svg>
)

const FacebookIcon = () => (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
)

export default function Contact() {
  return (
    <section id="contact" className="py-24 md:py-32 px-6" style={{ backgroundColor: '#f5eeea' }}>
      <div className="max-w-5xl mx-auto">
        <motion.div
          {...fadeUpView()}
          className="text-center mb-16"
        >
          <p className="font-script text-blush text-3xl mb-3">Get In Touch</p>
          <h2 className="font-serif text-3xl md:text-4xl font-bold uppercase tracking-widest mb-4">
            Booking &amp; Contact
          </h2>
          <div className="w-[60px] h-px bg-blush mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Left: Info */}
          <motion.div {...fadeUpView(0.1)} className="space-y-10">
            {/* Primary Booking */}
            <div>
              <p className="text-xs font-semibold tracking-widest uppercase text-blush mb-4">
                Online Booking
              </p>
              <p className="text-muted text-sm font-light mb-4 leading-relaxed">
                Most appointments are booked online through our That Time portal. Click below to
                view availability and book instantly.
              </p>
              <a
                href="https://that-time.co.uk/lovehannah"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-blush hover:bg-blushDark text-charcoal font-semibold px-8 py-3.5 rounded-full text-sm tracking-widest uppercase transition-colors shadow-md"
              >
                Book Your Appointment
              </a>
            </div>

            {/* Spray Tans */}
            <div>
              <p className="text-xs font-semibold tracking-widest uppercase text-blush mb-4">
                Spray Tan Enquiries
              </p>
              <p className="text-muted text-sm font-light mb-3 leading-relaxed">
                For spray tans and group bookings with Libby, please message her directly on
                Instagram.
              </p>
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-blushDark hover:underline"
              >
                <InstagramIcon />
                DM @Lbeautiesx on Instagram
              </a>
            </div>

            {/* Contact Details */}
            <div>
              <p className="text-xs font-semibold tracking-widest uppercase text-blush mb-4">
                Contact Details
              </p>
              <div className="space-y-3">
                <a
                  href="tel:07807936140"
                  className="flex items-center gap-3 text-sm text-charcoal hover:text-blushDark transition-colors"
                >
                  <svg className="w-4 h-4 text-blush shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                  </svg>
                  07807 936140
                </a>

                <div className="flex items-start gap-3 text-sm text-muted">
                  <svg className="w-4 h-4 text-blush shrink-0 mt-0.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                  </svg>
                  <span>
                    29 High Street, Uttoxeter,
                    <br />
                    Staffordshire, ST14 7HN
                  </span>
                </div>

                <a
                  href="https://www.facebook.com/LoveHannnah"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm text-charcoal hover:text-blushDark transition-colors"
                >
                  <span className="text-blush shrink-0"><FacebookIcon /></span>
                  Facebook — LoveHannnah
                </a>

                <a
                  href="https://www.instagram.com/lovehannah.ox/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm text-charcoal hover:text-blushDark transition-colors"
                >
                  <span className="text-blush shrink-0"><InstagramIcon /></span>
                  Instagram — @lovehannah.ox
                </a>
              </div>
            </div>

            {/* Opening Hours */}
            <div>
              <p className="text-xs font-semibold tracking-widest uppercase text-blush mb-4">
                Opening Hours
              </p>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="font-medium">Monday – Friday</span>
                  <span className="text-muted font-light">9:00 am – 5:00 pm</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Saturday – Sunday</span>
                  <span className="text-muted font-light">Closed</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Map */}
          <motion.div
            {...fadeUpView(0.2)}
            className="rounded-2xl overflow-hidden shadow-md h-80 lg:h-full min-h-[320px]"
          >
            <iframe
              title="Love Hannah location map"
              src="https://maps.google.com/maps?q=29+High+Street,+Uttoxeter,+ST14+7HN,+UK&output=embed&z=16"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '320px' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
