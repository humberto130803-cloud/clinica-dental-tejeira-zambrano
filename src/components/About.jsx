import { motion } from 'framer-motion'
import { FaCheckCircle, FaWhatsapp } from 'react-icons/fa'
import siteConfig from '../siteConfig'

const highlights = [
  'Atención profesional y delicada',
  'Precios accesibles para toda la familia',
  'Puntualidad garantizada',
  'Tecnología moderna y equipos de última generación',
  'Ambiente cómodo y agradable',
  'Más de 610 pacientes satisfechos',
]

export default function About() {
  return (
    <section id="nosotros" className="relative bg-surface py-20 md:py-28 overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="/post_1.jpg"
                alt="Equipo de Clínica Dental Tejeira Zambrano"
                className="w-full h-auto"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-accent text-white rounded-2xl px-6 py-4 shadow-xl hidden md:block">
              <div className="font-heading font-black text-3xl">{siteConfig.rating}★</div>
              <div className="text-sm font-medium">{siteConfig.reviewCount}+ reseñas</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <span className="text-accent font-heading font-bold text-sm uppercase tracking-wider">
              Sobre nosotros
            </span>
            <h2 className="font-heading font-black text-3xl md:text-4xl lg:text-5xl text-text-dark mt-3 mb-6 leading-tight">
              Calidad dental al alcance de{' '}
              <span className="text-primary">tu familia</span>
            </h2>
            <p className="text-text-muted text-lg leading-relaxed mb-8">
              En <strong className="text-text-dark">Clínica Dental Tejeira Zambrano</strong> nos dedicamos
              a cuidar la salud bucal de las familias de La Chorrera con profesionalismo, calidez
              y precios justos. Nuestra doctora es reconocida por su trabajo delicado y atención personalizada.
            </p>

            <div className="grid sm:grid-cols-2 gap-3 mb-8">
              {highlights.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.08 }}
                  className="flex items-start gap-2"
                >
                  <FaCheckCircle className="text-accent mt-1 shrink-0" />
                  <span className="text-text-dark text-sm font-medium">{item}</span>
                </motion.div>
              ))}
            </div>

            <a
              href={siteConfig.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-primary hover:bg-primary-light text-white px-6 py-3 rounded-full font-bold transition-colors"
            >
              <FaWhatsapp className="text-xl" />
              Contáctanos
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
