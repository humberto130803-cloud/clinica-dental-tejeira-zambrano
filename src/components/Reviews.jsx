import { motion } from 'framer-motion'
import { FaStar, FaGoogle } from 'react-icons/fa'
import siteConfig from '../siteConfig'

export default function Reviews() {
  return (
    <section
      id="resenas"
      className="relative py-20 md:py-28 overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=1920&q=80"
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
            Testimonios
          </span>
          <h2 className="font-heading font-black text-3xl md:text-4xl lg:text-5xl text-white mt-3 mb-4">
            Lo que dicen nuestros pacientes
          </h2>
          <div className="flex items-center justify-center gap-3 mt-4">
            <FaGoogle className="text-white text-2xl" />
            <div className="flex text-accent">
              {[...Array(5)].map((_, i) => (
                <FaStar key={i} className="text-lg" />
              ))}
            </div>
            <span className="text-white/70 text-lg font-medium">
              {siteConfig.rating}/5 — {siteConfig.reviewCount}+ reseñas
            </span>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {siteConfig.reviews.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:border-accent/30 transition-all"
            >
              <div className="flex text-accent mb-3">
                {[...Array(review.rating)].map((_, j) => (
                  <FaStar key={j} className="text-sm" />
                ))}
              </div>
              <p className="text-white/80 text-base leading-relaxed mb-4 italic">
                &ldquo;{review.text}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-accent/20 rounded-full flex items-center justify-center">
                  <span className="text-accent font-heading font-bold text-sm">
                    {review.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <div className="text-white font-semibold text-sm">{review.name}</div>
                  <div className="text-white/40 text-xs flex items-center gap-1">
                    <FaGoogle className="text-xs" /> Reseña de Google
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
