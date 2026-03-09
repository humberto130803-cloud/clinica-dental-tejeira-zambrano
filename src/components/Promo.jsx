import { motion } from 'framer-motion'
import { FaWhatsapp, FaCheckCircle, FaTag } from 'react-icons/fa'
import siteConfig from '../siteConfig'

export default function Promo() {
  return (
    <section
      id="promociones"
      className="relative bg-surface py-20 md:py-28 overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="text-accent font-heading font-bold text-sm uppercase tracking-wider">
            Ofertas especiales
          </span>
          <h2 className="font-heading font-black text-3xl md:text-4xl lg:text-5xl text-text-dark mt-3 mb-4">
            Tu sonrisa al mejor precio
          </h2>
          <p className="text-text-muted text-lg max-w-2xl mx-auto">
            Aprovecha nuestras promociones y cuida tu salud dental sin gastar de más.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {siteConfig.promos.map((promo, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="relative bg-white rounded-2xl shadow-xl overflow-hidden border border-surface-dark"
            >
              <div className="bg-gradient-to-r from-primary to-primary-light p-6">
                <div className="flex items-center gap-2 mb-2">
                  <FaTag className="text-accent" />
                  <span className="text-white/80 text-sm font-medium uppercase tracking-wide">Promoción</span>
                </div>
                <h3 className="font-heading font-bold text-white text-xl mb-1">
                  {promo.title}
                </h3>
                <div className="flex items-baseline gap-3">
                  <span className="font-heading font-black text-accent text-4xl md:text-5xl">
                    {promo.price}
                  </span>
                  {promo.regularPrice && (
                    <span className="text-white/40 line-through text-lg">
                      {promo.regularPrice}
                    </span>
                  )}
                </div>
              </div>

              <div className="p-6">
                <ul className="space-y-3 mb-6">
                  {promo.items.map((item, j) => (
                    <li key={j} className="flex items-start gap-2">
                      <FaCheckCircle className="text-accent mt-0.5 shrink-0" />
                      <span className="text-text-dark text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href={siteConfig.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-accent hover:bg-accent-dark text-white py-3 rounded-full font-bold flex items-center justify-center gap-2 transition-colors"
                >
                  <FaWhatsapp className="text-xl" />
                  {promo.cta}
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
