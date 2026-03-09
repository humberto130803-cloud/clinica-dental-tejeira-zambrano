import { motion } from 'framer-motion'
import { FaMapMarkerAlt, FaPhone, FaClock, FaWhatsapp } from 'react-icons/fa'
import siteConfig from '../siteConfig'

export default function Location() {
  return (
    <section id="ubicacion" className="relative bg-surface py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="text-accent font-heading font-bold text-sm uppercase tracking-wider">
            Encuéntranos
          </span>
          <h2 className="font-heading font-black text-3xl md:text-4xl lg:text-5xl text-text-dark mt-3 mb-4">
            Ubicación y horarios
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                <FaMapMarkerAlt className="text-primary text-xl" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-text-dark text-lg mb-1">Dirección</h3>
                <p className="text-text-muted">{siteConfig.fullAddress}</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                <FaPhone className="text-primary text-xl" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-text-dark text-lg mb-1">Teléfonos</h3>
                <p className="text-text-muted">{siteConfig.phone} / {siteConfig.phoneSecondary}</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                <FaClock className="text-primary text-xl" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-text-dark text-lg mb-2">Horarios de atención</h3>
                <div className="space-y-1.5">
                  {siteConfig.schedule.map((item, i) => (
                    <div
                      key={i}
                      className={`flex justify-between text-sm py-1.5 px-3 rounded ${
                        item.hours === 'Cerrado'
                          ? 'bg-red-50 text-red-600'
                          : i % 2 === 0
                          ? 'bg-surface-dark text-text-dark'
                          : 'text-text-dark'
                      }`}
                    >
                      <span className="font-medium">{item.day}</span>
                      <span>{item.hours}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <a
              href={siteConfig.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-accent hover:bg-accent-dark text-white px-6 py-3 rounded-full font-bold transition-colors"
            >
              <FaWhatsapp className="text-xl" />
              Escríbenos por WhatsApp
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="rounded-2xl overflow-hidden shadow-xl h-[400px] lg:h-full min-h-[400px]"
          >
            <iframe
              src={siteConfig.mapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación de Clínica Dental Tejeira Zambrano"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
