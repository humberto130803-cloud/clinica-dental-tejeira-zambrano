import { motion } from 'framer-motion'
import {
  FaTooth, FaTeethOpen, FaTeeth, FaMagic, FaScrewdriver,
  FaFillDrip, FaSyringe, FaHandHoldingMedical, FaSmile, FaStar, FaXRay
} from 'react-icons/fa'
import siteConfig from '../siteConfig'

const iconMap = {
  FaTooth, FaTeethOpen, FaTeeth, FaMagic, FaScrewdriver,
  FaFillDrip, FaSyringe, FaHandHoldingMedical, FaSmile, FaStar, FaXRay,
}

export default function Services() {
  return (
    <section
      id="servicios"
      className="relative py-20 md:py-28 overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1606265752439-1f18756aa5fc?w=1920&q=80"
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-primary-dark/95" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="text-accent font-heading font-bold text-sm uppercase tracking-wider">
            Nuestros servicios
          </span>
          <h2 className="font-heading font-black text-3xl md:text-4xl lg:text-5xl text-white mt-3 mb-4">
            Todo para tu salud bucal
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Ofrecemos una amplia gama de servicios dentales con la mejor atención y precios accesibles.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {siteConfig.services.map((service, i) => {
            const Icon = iconMap[service.icon] || FaTooth
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:bg-white/10 hover:border-accent/30 transition-all group"
              >
                <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-accent/30 transition-colors">
                  <Icon className="text-accent text-xl" />
                </div>
                <h3 className="font-heading font-bold text-white text-base mb-2">
                  {service.name}
                </h3>
                <p className="text-white/50 text-sm leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
