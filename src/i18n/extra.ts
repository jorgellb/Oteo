/**
 * Strings added in the 2026 redesign. They are merged on top of `ui.ts`
 * (see utils.ts), so a key here also overrides the original one.
 * `es` is the source of truth; every other language must define the same keys.
 */
const es = {
  'areas.nav': 'Zonas que atendemos',
  'areas.dentist.in': 'Dentista para {town}',
  'areas.drive': '{min} min en coche · {km} km',
  'areas.nearby.eyebrow': 'Pueblos cercanos',
  'areas.nearby.title': 'También atendemos a pacientes de',
  'areas.nearby.desc': 'Recibimos cada semana a pacientes de todo el Levante Almeriense. Elige tu pueblo para ver cómo llegar y qué podemos hacer por ti.',
  'areas.all': 'Ver todas las zonas',
  'areas.route': 'Cómo llegar desde {town}',
  'areas.dentist.list': 'Dentista en',
  'slider.prev': 'Anterior',
  'slider.next': 'Siguiente',
  'slider.pause': 'Pausar el pase automático',
  'slider.play': 'Reanudar el pase automático',
  'slider.goto': 'Ir a la reseña',
  'hero.in.vera': 'en Vera',
  'form.reason.other': 'Otros',
  'consent.text': 'He leído y acepto la {privacy} y el {legal}.',
  'consent.privacy': 'política de privacidad',
  'consent.legal': 'aviso legal',
  'form.optional': 'opcional',
  'faq.more.title': '¿Tienes otra duda?',
  'faq.more.desc': 'Escríbenos o llámanos y te respondemos encantados, en tu idioma.',
  // Navigation & shared UI
  'nav.home': 'Inicio',
  'nav.pricing': 'Precios y financiación',
  'nav.mega.title': 'Especialidades',
  'nav.mega.subtitle': 'Todos nuestros tratamientos dentales en Vera',
  'nav.mega.promo.title': 'Primera visita gratuita',
  'nav.mega.promo.desc': 'Valoración completa, diagnóstico y presupuesto sin compromiso.',
  'nav.menu.open': 'Abrir menú',
  'nav.menu.close': 'Cerrar menú',
  'nav.call': 'Llámanos',
  'a11y.skip': 'Saltar al contenido',
  'a11y.whatsapp': 'Escríbenos por WhatsApp',
  'breadcrumb.label': 'Ruta de navegación',

  // Related treatments (internal linking)
  'related.eyebrow': 'Sigue explorando',
  'related.title': 'Tratamientos relacionados',
  'related.desc': 'Muchos pacientes combinan varios tratamientos para conseguir el mejor resultado. Estos son los que suelen ir de la mano.',
  'related.all': 'Ver todos los tratamientos',

  // Call-to-action band
  'cta.title': '¿Hablamos de tu sonrisa?',
  'cta.desc': 'Te escuchamos, te explicamos tus opciones con calma y te damos un presupuesto claro y sin compromiso. Atendemos en español, inglés, alemán, neerlandés y francés.',
  'cta.call': 'Llamar ahora',

  // Home: hero
  'home.hero.badge': 'Clínica dental en Vera · Almería',
  'home.hero.h1.lead': 'Tu clínica dental',
  'home.hero.h1.accent': 'de confianza en Vera',
  'home.stat.years': 'años de experiencia',
  'home.stat.languages': 'idiomas en consulta',
  'home.stat.rating': 'valoración en Google',
  'home.stat.specialties': 'especialidades',
  'home.scroll': 'Descubre más',

  // Home: trust strip
  'trust.1': 'Implantes Straumann®',
  'trust.2': 'Ortodoncia invisible con alineadores',
  'trust.3': 'Diagnóstico 3D con CBCT',
  'trust.4': 'Endodoncia con microscopio',
  'trust.5': 'Financiación al 0 %',
  'trust.6': 'Atendemos en 5 idiomas',
  'trust.7': 'Primera visita gratuita',

  // Home: presentation
  'home.presentation.accent': 'donde el detalle marca la diferencia',
  'home.presentation.role': 'Directora · Cirugía e implantología',

  // Home: process
  'process.eyebrow': 'Cómo trabajamos',
  'process.title': 'Tu tratamiento, paso a paso',
  'process.desc': 'Sin prisas y sin sorpresas: sabrás en todo momento qué vamos a hacer, por qué y cuánto cuesta.',
  'process.1.title': 'Primera visita gratuita',
  'process.1.desc': 'Te escuchamos y hacemos una revisión completa de tu boca para entender qué necesitas.',
  'process.2.title': 'Diagnóstico digital',
  'process.2.desc': 'Con imagen 3D (CBCT) y escaneado digital planificamos cada caso con precisión.',
  'process.3.title': 'Plan y presupuesto claros',
  'process.3.desc': 'Te explicamos las opciones y te damos un presupuesto detallado, con financiación al 0 % si la necesitas.',
  'process.4.title': 'Tratamiento y seguimiento',
  'process.4.desc': 'Te acompañamos durante el tratamiento y después, con revisiones para que el resultado dure.',

  // Home: areas served
  'areas.eyebrow': 'Dónde estamos',
  'areas.title': 'Tu dentista en el Levante Almeriense',
  'areas.desc': 'Estamos en el centro de Vera (Av. de Baria, 4) y atendemos a pacientes de Garrucha, Mojácar, Cuevas del Almanzora, Turre, Antas, Los Gallardos y toda la comarca.',
  'areas.sea': 'Mar Mediterráneo',

  // Team
  'team.title': 'Un equipo cercano e implicado en tu salud',
  'team.cta': 'Conoce a todo el equipo',
  'role.director': 'Cirugía, implantología y estética dental',
  'role.reception': 'Recepcionista',
  'role.ortho': 'Ortodoncista y odontopediatría',
  'role.assistant': 'Auxiliar de clínica',
  'role.endo': 'Odontología general y endodoncia',
  'role.advisor': 'Asesora dental',
  'role.hygienist': 'Higienista dental',
  'role.general': 'Odontología general',

  // Appointment
  'appointment.accent': 'cuidamos cada detalle',

  // Footer
  'footer.col.clinic': 'La clínica',
  'footer.cta.title': '¿Empezamos?',
  'footer.tagline': 'Odontología de excelencia en Vera, Almería, desde hace más de 10 años.',
  'footer.closed': 'Sáb. y dom.',
  'footer.closed.value': 'Cerrado',

  // SEO
  'meta.default.description': 'Clínica Dental Koral en Vera, Almería: implantes Straumann, ortodoncia invisible, estética dental y odontopediatría. Primera visita gratuita.',
  'contact.title.meta': 'Contacto y cita | Clínica Dental Koral en Vera',
  'contact.meta.description': 'Contacta con Clínica Dental Koral en Vera (Almería): teléfono, WhatsApp, email y formulario. Primera visita gratuita en la Av. de Baria, 4.',
  'legal.meta.description': 'Información legal de Clínica Dental Koral, clínica dental en Vera (Almería).',
};

type Dict = Record<keyof typeof es, string>;

const en: Dict = {
  'areas.nav': 'Areas we serve',
  'areas.dentist.in': 'Dentist for {town}',
  'areas.drive': '{min} min drive · {km} km',
  'areas.nearby.eyebrow': 'Nearby towns',
  'areas.nearby.title': 'We also welcome patients from',
  'areas.nearby.desc': 'Every week we see patients from all over the Levante Almeriense. Choose your town to see how to get here and what we can do for you.',
  'areas.all': 'See all areas',
  'areas.route': 'How to get here from {town}',
  'areas.dentist.list': 'Dentist for',
  'slider.prev': 'Previous',
  'slider.next': 'Next',
  'slider.pause': 'Pause autoplay',
  'slider.play': 'Resume autoplay',
  'slider.goto': 'Go to review',
  'hero.in.vera': 'in Vera',
  'form.reason.other': 'Other',
  'consent.text': 'I have read and accept the {privacy} and the {legal}.',
  'consent.privacy': 'privacy policy',
  'consent.legal': 'legal notice',
  'form.optional': 'optional',
  'faq.more.title': 'Still have a question?',
  'faq.more.desc': 'Message or call us and we will be happy to help, in your language.',
  'nav.home': 'Home',
  'nav.pricing': 'Prices & financing',
  'nav.mega.title': 'Specialities',
  'nav.mega.subtitle': 'All our dental treatments in Vera',
  'nav.mega.promo.title': 'Free first visit',
  'nav.mega.promo.desc': 'Full assessment, diagnosis and a no-obligation quote.',
  'nav.menu.open': 'Open menu',
  'nav.menu.close': 'Close menu',
  'nav.call': 'Call us',
  'a11y.skip': 'Skip to content',
  'a11y.whatsapp': 'Message us on WhatsApp',
  'breadcrumb.label': 'Breadcrumb',

  'related.eyebrow': 'Keep exploring',
  'related.title': 'Related treatments',
  'related.desc': 'Many patients combine several treatments to get the best result. These are the ones that usually go together.',
  'related.all': 'See all treatments',

  'cta.title': "Let's talk about your smile",
  'cta.desc': 'We listen, explain your options calmly and give you a clear, no-obligation quote. We speak Spanish, English, German, Dutch and French.',
  'cta.call': 'Call now',

  'home.hero.badge': 'Dental clinic in Vera · Almería',
  'home.hero.h1.lead': 'Your trusted',
  'home.hero.h1.accent': 'dental clinic in Vera',
  'home.stat.years': 'years of experience',
  'home.stat.languages': 'languages spoken',
  'home.stat.rating': 'Google rating',
  'home.stat.specialties': 'specialities',
  'home.scroll': 'Discover more',

  'trust.1': 'Straumann® implants',
  'trust.2': 'Clear aligner orthodontics',
  'trust.3': '3D CBCT diagnosis',
  'trust.4': 'Microscope-assisted root canals',
  'trust.5': '0% financing',
  'trust.6': 'We speak 5 languages',
  'trust.7': 'Free first visit',

  'home.presentation.accent': 'where every detail matters',
  'home.presentation.role': 'Clinical director · Surgery & implantology',

  'process.eyebrow': 'How we work',
  'process.title': 'Your treatment, step by step',
  'process.desc': 'No rush and no surprises: you will always know what we are going to do, why, and what it costs.',
  'process.1.title': 'Free first visit',
  'process.1.desc': 'We listen to you and carry out a full check-up to understand what you need.',
  'process.2.title': 'Digital diagnosis',
  'process.2.desc': 'With 3D imaging (CBCT) and digital scanning we plan every case precisely.',
  'process.3.title': 'A clear plan and quote',
  'process.3.desc': 'We explain your options and give you a detailed quote, with 0% financing if you need it.',
  'process.4.title': 'Treatment and follow-up',
  'process.4.desc': 'We are with you during the treatment and afterwards, with check-ups so the results last.',

  'areas.eyebrow': 'Where to find us',
  'areas.title': 'Your dentist in Vera and the Almería coast',
  'areas.desc': 'We are in the centre of Vera (Av. de Baria, 4) and welcome patients from Garrucha, Mojácar, Cuevas del Almanzora, Turre, Antas, Los Gallardos and the whole area.',
  'areas.sea': 'Mediterranean Sea',

  'team.title': 'A caring team committed to your health',
  'team.cta': 'Meet the whole team',
  'role.director': 'Surgery, implantology & cosmetic dentistry',
  'role.reception': 'Receptionist',
  'role.ortho': 'Orthodontist & paediatric dentistry',
  'role.assistant': 'Dental assistant',
  'role.endo': 'General dentistry & endodontics',
  'role.advisor': 'Patient advisor',
  'role.hygienist': 'Dental hygienist',
  'role.general': 'General dentistry',

  'appointment.accent': 'every detail matters',

  'footer.col.clinic': 'The clinic',
  'footer.cta.title': 'Shall we start?',
  'footer.tagline': 'Excellent dentistry in Vera, Almería, for more than 10 years.',
  'footer.closed': 'Sat & Sun',
  'footer.closed.value': 'Closed',

  'meta.default.description': 'Koral Dental Clinic in Vera, Almería: Straumann implants, clear aligners, cosmetic dentistry and children’s dentistry. English-speaking team. Free first visit.',
  'contact.title.meta': 'Contact & appointments | Koral Dental Clinic Vera',
  'contact.meta.description': 'Contact Koral Dental Clinic in Vera, Almería: phone, WhatsApp, email and online form. English-speaking team and a free first visit.',
  'legal.meta.description': 'Legal information for Koral Dental Clinic, a dental clinic in Vera (Almería, Spain).',
};

export const extra = { es, en };
