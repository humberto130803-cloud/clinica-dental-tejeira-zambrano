import { FaInstagram, FaTiktok, FaWhatsapp, FaPhoneAlt, FaMapMarkerAlt } from 'react-icons/fa'
import siteConfig from '../siteConfig'

export default function Footer() {
  return (
    <footer className="bg-primary-dark border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src="/logo.jpg" alt={siteConfig.businessName} className="h-10 rounded-md" />
              <div>
                <span className="font-heading font-bold text-white text-sm block">Clínica Dental</span>
                <span className="font-heading font-semibold text-accent text-xs block">Tejeira Zambrano</span>
              </div>
            </div>
            <p className="text-white/50 text-sm leading-relaxed">
              Atención dental profesional a precios accesibles en La Chorrera, Panamá Oeste.
            </p>
          </div>

          <div>
            <h4 className="font-heading font-bold text-white mb-4">Contacto</h4>
            <div className="space-y-3">
              <a
                href={siteConfig.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-white/60 hover:text-accent transition-colors text-sm"
              >
                <FaWhatsapp /> {siteConfig.phone}
              </a>
              <a
                href={`tel:+507${siteConfig.phoneSecondary.replace('-', '')}`}
                className="flex items-center gap-2 text-white/60 hover:text-accent transition-colors text-sm"
              >
                <FaPhoneAlt /> {siteConfig.phoneSecondary}
              </a>
              <div className="flex items-start gap-2 text-white/60 text-sm">
                <FaMapMarkerAlt className="mt-1 shrink-0" />
                <span>{siteConfig.address}, {siteConfig.city}</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-heading font-bold text-white mb-4">Horario</h4>
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-white/60">
                <span>Lun - Vie</span>
                <span>8:00am - 5:00pm</span>
              </div>
              <div className="flex justify-between text-white/60">
                <span>Sábado</span>
                <span>8:00am - 12:00pm</span>
              </div>
              <div className="flex justify-between text-white/40">
                <span>Domingo</span>
                <span>Cerrado</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-heading font-bold text-white mb-4">Síguenos</h4>
            <div className="flex gap-3">
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 hover:bg-accent rounded-lg flex items-center justify-center text-white transition-colors"
                aria-label="Instagram"
              >
                <FaInstagram className="text-lg" />
              </a>
              <a
                href={siteConfig.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 hover:bg-accent rounded-lg flex items-center justify-center text-white transition-colors"
                aria-label="TikTok"
              >
                <FaTiktok className="text-lg" />
              </a>
              <a
                href={siteConfig.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 hover:bg-accent rounded-lg flex items-center justify-center text-white transition-colors"
                aria-label="WhatsApp"
              >
                <FaWhatsapp className="text-lg" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/5 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs text-center md:text-left">
            &copy; {new Date().getFullYear()} {siteConfig.businessName}. Todos los derechos reservados.
          </p>
          <p className="text-white/30 text-xs text-center md:text-right">
            Desarrollado por{' '}
            <a
              href="https://axiomsais.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent/60 hover:text-accent transition-colors"
            >
              Axiom Software & AI Solutions
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
