import { motion } from 'framer-motion'

const galleryItems = [
  { src: '/post_2.jpg', alt: 'Nuestros servicios dentales' },
  { src: '/post_9.jpg', alt: 'Atención profesional en la clínica' },
  { src: '/post_8.jpg', alt: 'Alineadores dentales' },
  { src: '/post_6.jpg', alt: 'Implantes dentales' },
  { src: '/post_3.jpg', alt: 'Promoción especial' },
  { src: '/post_7.jpg', alt: 'Limpieza dental profesional' },
]

export default function Gallery() {
  return (
    <section className="relative py-20 md:py-28 bg-primary-dark overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="text-accent font-heading font-bold text-sm uppercase tracking-wider">
            Nuestra clínica
          </span>
          <h2 className="font-heading font-black text-3xl md:text-4xl lg:text-5xl text-white mt-3 mb-4">
            Conócenos de cerca
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Instalaciones modernas y un equipo comprometido con tu salud bucal.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {galleryItems.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative rounded-xl overflow-hidden group aspect-[4/5]"
            >
              <img
                src={item.src}
                alt={item.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
