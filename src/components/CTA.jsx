import { motion } from 'framer-motion'
import { FaWhatsapp, FaPhoneAlt } from 'react-icons/fa'
import siteConfig from '../siteConfig'

export default function CTA() {
  return (
    <section
      id="contacto"
      className="relative py-20 md:py-28 overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=1920&q=80"
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 to-primary-dark/90" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="font-heading font-black text-3xl md:text-4xl lg:text-5xl text-white mb-6 leading-tight">
            ¿Listo para cuidar tu sonrisa?
          </h2>
          <p className="text-white/70 text-lg md:text-xl mb-10 max-w-2xl mx-auto">
            Agenda tu cita hoy y recibe atención dental profesional a precios accesibles.
            ¡Tu primera consulta con limpieza y radiografía por solo $50!
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={siteConfig.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-accent hover:bg-accent-dark text-white px-8 py-4 rounded-full font-bold text-lg flex items-center justify-center gap-3 transition-all hover:scale-105 shadow-lg shadow-accent/30"
            >
              <FaWhatsapp className="text-2xl" />
              WhatsApp: {siteConfig.phone}
            </a>
            <a
              href={`tel:+507${siteConfig.phoneSecondary.replace('-', '')}`}
              className="border-2 border-white/30 hover:border-accent text-white px-8 py-4 rounded-full font-semibold text-lg flex items-center justify-center gap-3 transition-all hover:bg-white/5"
            >
              <FaPhoneAlt />
              Llamar: {siteConfig.phoneSecondary}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
