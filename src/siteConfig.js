const siteConfig = {
  businessName: 'Clínica Dental Tejeira Zambrano',
  shortName: 'Tejeira Zambrano',
  tagline: 'Tu sonrisa en las mejores manos',
  subtitle: 'Atención dental profesional a precios accesibles en La Chorrera',
  description: 'Clínica dental profesional en La Chorrera, Panamá. Ofrecemos consultas, limpiezas, ortodoncia, implantes y más a precios módicos.',

  phone: '6355-1685',
  phoneSecondary: '830-4908',
  whatsappLink: 'https://wa.me/50763551685',
  whatsappSecondary: 'https://wa.me/5078304908',
  instagram: '@clinicadentaltejeirazambrano',
  instagramUrl: 'https://www.instagram.com/clinicadentaltejeirazambrano',
  tiktok: '@c.dental.tejeirazambrano',
  tiktokUrl: 'https://www.tiktok.com/@c.dental.tejeirazambrano',

  address: 'Blvd. Costa Verde, Paseo Costa Verde',
  city: 'La Chorrera',
  province: 'Panamá Oeste',
  country: 'Panamá',
  fullAddress: 'Blvd. Costa Verde, Paseo Costa Verde, La Chorrera, Provincia de Panamá Oeste, Panamá',
  mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.5!2d-79.785!3d8.884!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8faca8f0e7c0ed03%3A0x5e74f1a15e8f5e15!2sCl%C3%ADnica%20Dental%20Tejeira%20Zambrano!5e0!3m2!1ses!2spa!4v1700000000000',

  rating: 4.6,
  reviewCount: 610,

  schedule: [
    { day: 'Lunes', hours: '8:00 a.m. – 5:00 p.m.' },
    { day: 'Martes', hours: '8:00 a.m. – 5:00 p.m.' },
    { day: 'Miércoles', hours: '8:00 a.m. – 5:00 p.m.' },
    { day: 'Jueves', hours: '8:00 a.m. – 5:00 p.m.' },
    { day: 'Viernes', hours: '8:00 a.m. – 5:00 p.m.' },
    { day: 'Sábado', hours: '8:00 a.m. – 12:00 p.m.' },
    { day: 'Domingo', hours: 'Cerrado' },
  ],

  services: [
    { name: 'Consulta Dental General', icon: 'FaTooth', description: 'Evaluación completa de tu salud bucal con diagnóstico profesional.' },
    { name: 'Limpieza Dental', icon: 'FaTeethOpen', description: 'Profilaxis profesional con pulido coronario y aplicación de flúor.' },
    { name: 'Ortodoncia', icon: 'FaTeeth', description: 'Brackets y tratamientos para alinear tus dientes correctamente.' },
    { name: 'Alineadores Dentales', icon: 'FaMagic', description: 'Alineadores removibles con última tecnología. Cómodos y estéticos.' },
    { name: 'Implantes Dentales', icon: 'FaScrewdriver', description: 'Recupera tu sonrisa con implantes de alta calidad.' },
    { name: 'Restauraciones de Resina', icon: 'FaFillDrip', description: 'Calzas y empastes estéticos para restaurar tus dientes.' },
    { name: 'Endodoncia', icon: 'FaSyringe', description: 'Tratamientos de conducto para salvar tus dientes naturales.' },
    { name: 'Extracciones Dentales', icon: 'FaHandHoldingMedical', description: 'Extracciones seguras con el mínimo de molestia.' },
    { name: 'Prótesis Dental', icon: 'FaSmile', description: 'Prótesis fijas y removibles para recuperar tu función masticatoria.' },
    { name: 'Blanqueamiento Dental', icon: 'FaStar', description: 'Blanqueamiento profesional para una sonrisa más brillante.' },
    { name: 'Radiografías Dentales', icon: 'FaXRay', description: 'Radiografías panorámicas para un diagnóstico completo y preciso.' },
  ],

  promos: [
    {
      title: 'Paquete de Consulta',
      price: '$50.00',
      regularPrice: '$67.00',
      items: ['Consulta', 'Limpieza dental con pulido coronario y flúor', 'Radiografía panorámica', 'Recomendaciones de higiene bucal'],
      cta: '¡Agenda hoy!',
    },
    {
      title: '10% de Descuento en Calzas',
      price: '10% OFF',
      items: ['Restauraciones dentales (calzas)', 'Aplica los miércoles', 'No aplica con otras promociones'],
      cta: 'Aprovecha la oferta',
    },
  ],

  reviews: [
    { name: 'Jjaenmedina Medina', rating: 5, text: 'Excelente atención, muy puntuales, personal muy atentos y profesionales, me encantó.' },
    { name: 'Marilyn R.', rating: 5, text: 'Puntual, buena atención, buen precio, local cómodo y agradable. La doctora muy delicada con su trabajo. Satisfecha con la atención.' },
    { name: 'Dylan Calvo', rating: 5, text: 'Me gustó, tiene todo lo necesario para tu limpieza dental y los brackets. Es recomendable.' },
    { name: 'Caroline', rating: 5, text: 'Excelente atención y sobre todo módicos precios.' },
    { name: 'Mohammad Yousef', rating: 5, text: 'Excelente.' },
  ],

  faqs: [
    { q: '¿Cuáles son los horarios de atención?', a: 'Atendemos de lunes a viernes de 8:00 a.m. a 5:00 p.m. y sábados de 8:00 a.m. a 12:00 p.m.' },
    { q: '¿Dónde están ubicados?', a: 'Estamos en Paseo Costa Verde, Blvd. Costa Verde, La Chorrera, Panamá Oeste.' },
    { q: '¿Aceptan pacientes sin cita previa?', a: 'Recomendamos agendar tu cita vía WhatsApp al 6355-1685 para garantizar disponibilidad y atención puntual.' },
    { q: '¿Cuánto cuesta una consulta dental?', a: 'Tenemos un paquete especial de consulta + limpieza + radiografía panorámica por solo $50.00.' },
    { q: '¿Ofrecen ortodoncia?', a: 'Sí, ofrecemos brackets tradicionales y alineadores dentales con última tecnología.' },
    { q: '¿Realizan implantes dentales?', a: 'Sí, realizamos tratamientos con implantes dentales de alta calidad para recuperar tu sonrisa.' },
  ],

  trustStats: [
    { value: '4.6★', label: 'Calificación Google' },
    { value: '610+', label: 'Reseñas de pacientes' },
    { value: '6', label: 'Días de atención' },
    { value: '$50', label: 'Consulta + limpieza' },
  ],
}

export default siteConfig
