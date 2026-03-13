import { motion } from 'motion/react'
import { Badge } from '@/components/ui/badge'

const specialists = [
  {
    name: 'Hannah',
    role: 'Owner & Master Technician',
    bio: 'As the founder of Love Hannah, Hannah specializes in transformative permanent makeup, advanced laser removal, and flawless brow styling. With an eye for detail and a passion for natural enhancements, she ensures every client leaves feeling their absolute best.',
    tags: ['Microblading', 'Lip Blush', 'Laser Removal', 'Cryopen'],
    image:
      'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=600&h=500&q=80',
    cta: { label: 'Book with Hannah', href: 'https://that-time.co.uk/lovehannah', outline: false },
  },
  {
    name: 'Libby',
    role: 'Lash & Aesthetic Technician',
    bio: 'Libby is our resident lash and aesthetics expert. From natural Korean lash lifts to dramatic Mega Volume extensions, she tailors every set to your unique eye shape. She also provides expert waxing and bespoke spray tanning services.',
    tags: ['Lash Extensions', 'Lash Lifts', 'Body Waxing', 'Spray Tans'],
    image:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&h=500&q=80',
    cta: {
      label: 'DM @Lbeautiesx to Book',
      href: 'https://www.instagram.com/lovehannah.ox/',
      outline: true,
    },
  },
]

export default function Team() {
  return (
    <section id="team" className="py-24 md:py-32 px-6" style={{ backgroundColor: '#f5eeea' }}>
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="text-center mb-16"
        >
          <p className="font-script text-blush text-3xl mb-3">The Experts</p>
          <h2 className="font-serif text-3xl md:text-4xl font-bold uppercase tracking-widest mb-4">
            Meet the Specialists
          </h2>
          <div className="w-[60px] h-px bg-blush mx-auto mb-6" />
          <p className="text-muted font-light max-w-xl mx-auto">
            Two dedicated specialists, one shared passion for helping you look and feel your very
            best.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {specialists.map((s, i) => (
            <motion.div
              key={s.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.7, delay: i * 0.15, ease: 'easeOut' }}
              whileHover={{ y: -4, boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
              className="bg-cream rounded-2xl overflow-hidden shadow-md transition-shadow duration-300"
            >
              {/* Image */}
              <div className="relative overflow-hidden h-72 md:h-80">
                <motion.img
                  src={s.image}
                  alt={`${s.name} – ${s.role}`}
                  className="w-full h-full object-cover object-top"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.5 }}
                />
                <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-cream to-transparent" />
              </div>

              {/* Body */}
              <div className="p-8 pt-4">
                <div className="flex items-baseline gap-3 mb-1">
                  <h3 className="font-serif text-2xl font-bold">{s.name}</h3>
                  <span className="text-blush text-xs font-semibold tracking-widest uppercase">
                    {s.role}
                  </span>
                </div>
                <p className="text-muted text-sm leading-relaxed mb-6 font-light">{s.bio}</p>

                <div className="mb-6">
                  <p className="text-xs font-semibold tracking-widest uppercase text-charcoal mb-2">
                    Specialities
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {s.tags.map((tag) => (
                      <Badge key={tag}>{tag}</Badge>
                    ))}
                  </div>
                </div>

                <a
                  href={s.cta.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`block text-center font-semibold px-6 py-3 rounded-full text-sm tracking-widest uppercase transition-colors ${
                    s.cta.outline
                      ? 'border border-blush text-charcoal hover:bg-blush'
                      : 'bg-blush hover:bg-blushDark text-charcoal'
                  }`}
                >
                  {s.cta.label}
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
