/**
 * Copy of the local landing pages (one per town or district), in Spanish and
 * English. Every town has its own text — angle, route, reasons, treatments and
 * FAQs — so no page is another page with the name swapped. Figures (km, min,
 * roads, walking times, hours, phone) are never typed here: they come from
 * src/data/towns.ts and src/data/clinic.ts through `TownCtx`.
 *
 * `[[routeKey|text]]` becomes an internal link (see TownPage.astro).
 */
import type { Lang, TownKey, TreatmentKey } from '../i18n/routes';

/** Live figures, already formatted for the page language. */
export type TownCtx = {
  /** Main route: distance (localised decimal), minutes without traffic. */
  km: string;
  min: number;
  /** Roads of the main route as a phrase: "la M-506, la M-50 y la A-5" / "the M-506, M-50 and A-5". */
  via: string;
  /** Estimated walk from the town or district centre, in minutes. */
  walk: number;
  /** Estimated walk from each metro station near the clinic, in minutes. */
  jv: number;
  pl: number;
  ps: number;
  /** Straight-line distance from Joaquín Vilumbrales, e.g. "750 m". */
  jvDist: string;
  phone: string;
  email: string;
  address: string;
  /** English indefinite article + number ("a 12", "an 18"); just the number in Spanish. */
  a: (n: number) => string;
  /** Opening hours as a sentence, and the latest closing times. */
  hours: string;
  late: string;
  fri: string;
};

export type TownCopy = {
  metaTitle: string;
  metaDesc: string;
  /** Name of the dental Service in structured data. */
  service: string;
  eyebrow: string;
  h1: string;
  accent: string;
  lead: string;
  /** Hero ticket: where the trip starts, and whether walking is the headline. */
  ticketFrom: string;
  mode: 'walk' | 'car';
  motif: { title: string; label: string; caption: string };
  route: { title: string; body: string[]; steps: [string, string][] };
  why: { title: string; accent: string; intro: string; items: [string, string][] };
  treatments: { title: string; intro: string; items: { key: TreatmentKey; text: string }[] };
  faqTitle: string;
  faqs: [string, string][];
};

type Builder = (c: TownCtx) => TownCopy;

export const TOWN_CONTENT: Record<TownKey, Record<Lang, Builder>> = {
  // ─────────────────────────────────────────────────────────────── Valderas
  valderas: {
    es: (c) => ({
      metaTitle: 'Dentista en San José de Valderas, Alcorcón | Oteo Dental',
      metaDesc: `Clínica dental familiar en pleno San José de Valderas, a unos ${c.walk} min a pie del centro del barrio y a ${c.jvDist} del metro. Más de 35 años en el barrio.`,
      service: 'Dentista en San José de Valderas (Alcorcón)',
      eyebrow: 'San José de Valderas · Alcorcón',
      h1: 'Dentista en San José de Valderas',
      accent: 'a la vuelta de la esquina',
      lead: `Somos la clínica dental del barrio desde hace más de 35 años. El Dr. Jesús Oteo Calatayud la abrió en San José de Valderas para cuidar de la gente de aquí, y la familia Oteo sigue en ello: que ir al dentista sea tan sencillo como bajar a hacer un recado. Desde el centro del barrio llegas paseando en unos ${c.walk} minutos. [[clinic|Conoce la clínica]].`,
      ticketFrom: 'Desde el centro del barrio',
      mode: 'walk',
      motif: {
        title: 'Ilustración de las manzanas de San José de Valderas y el paseo a pie hasta Oteo Dental',
        label: 'El barrio a pie',
        caption: 'Manzanas, patios interiores y el paseo hasta la Calle Betanzos.',
      },
      route: {
        title: 'Del portal de casa a la consulta, andando',
        body: [
          `Si vives en Valderas no necesitas el coche: desde el centro del barrio hasta la clínica hay un paseo de unos ${c.walk} minutos. Si vienes en coche, son ${c.km} km por ${c.via}, unos ${c.min} minutos.`,
          `¿Vienes de más lejos o con prisa? La estación de metro más cercana es Joaquín Vilumbrales (L10), a ${c.jvDist} en línea recta: unos ${c.jv} minutos andando. Parque Lisboa (L12) y Puerta del Sur (L10 y L12) quedan a algo más de un kilómetro.`,
        ],
        steps: [
          ['Sales de casa', 'Cualquier calle del barrio está a un paseo de la consulta.'],
          ['Calle Sahagún', 'En coche, el camino más corto entra por la Calle Sahagún.'],
          ['Calle Betanzos, 6', 'Local A. Mónica te recibe en recepción.'],
        ],
      },
      why: {
        title: 'La clínica de toda la vida,',
        accent: 'con la tecnología de hoy',
        intro: 'Ser el dentista del barrio no es solo estar cerca. Es conocer tu historia, tener a mano tus radiografías de hace años y saber qué te preocupa antes de que lo cuentes.',
        items: [
          ['Más de 35 años en Valderas', 'La clínica nació aquí, con una idea sencilla: una odontología de calidad para la gente del barrio. Seguimos con la misma idea.'],
          ['Caras conocidas', 'Álvaro, Marta y Beatriz Oteo Zaccagnini, con Mónica en recepción. Un equipo familiar que te trata por tu nombre.'],
          ['Revisiones sin coger el coche', `La revisión anual, una limpieza o el control de la ortodoncia de los niños caben en un rato libre: estamos a ${c.walk} minutos andando.`],
        ],
      },
      treatments: {
        title: 'Lo que más se busca desde el barrio',
        intro: 'Familias con niños, mayores que quieren volver a masticar bien y encías que piden atención: estos son los tratamientos por los que más se nos pregunta desde Valderas.',
        items: [
          { key: 'odontopediatria', text: 'Primera visita del bebé (de 0 a 3 años) y revisiones a partir de los 4: prevención, higiene y caries infantil, cerca de casa y del cole.' },
          { key: 'periodoncia', text: '¿Te sangran las encías? Sondaje periodontal digital, curetaje con ultrasonidos y curetas, y reevaluación a los 30 días.' },
          { key: 'rehabilitacion', text: 'Coronas de disilicato de litio o zirconio, incrustaciones y prótesis para recuperar la comodidad al masticar.' },
        ],
      },
      faqTitle: 'Dudas de los vecinos de Valderas',
      faqs: [
        ['¿Dónde está exactamente la clínica?', `En la ${c.address}, en pleno San José de Valderas. Desde el centro del barrio son unos ${c.walk} minutos a pie.`],
        ['¿Qué estación de metro me queda más cerca?', `Joaquín Vilumbrales, de la línea 10, a ${c.jvDist} en línea recta (unos ${c.jv} minutos andando). También tienes Parque Lisboa (L12), a unos ${c.pl} minutos, y Puerta del Sur (L10 y L12), a unos ${c.ps}.`],
        ['¿Atendéis a bebés y niños pequeños?', 'Sí. Hacemos la primera visita del bebé, de 0 a 3 años, y revisiones para niñas y niños a partir de los 4. Te contamos cómo en [[odontopediatria|odontopediatría]].'],
        ['Me sangran las encías al cepillarme, ¿es normal?', 'No conviene dejarlo pasar: suele ser el primer aviso de inflamación de las encías. Medimos cada bolsa con sondaje periodontal digital y te explicamos qué necesitas. Más en [[periodoncia|periodoncia]].'],
        ['¿Qué horario tenéis?', `Atendemos ${c.hours}. Sábados y domingos, cerrado.`],
      ],
    }),
    en: (c) => ({
      metaTitle: 'Dentist in San José de Valderas, Alcorcón | Oteo Dental',
      metaDesc: `Family dental clinic in the heart of San José de Valderas, about ${c.a(c.walk)}-minute walk from the centre and ${c.jvDist} from the metro. 35+ years in the area.`,
      service: 'Dentist in San José de Valderas (Alcorcón)',
      eyebrow: 'San José de Valderas · Alcorcón',
      h1: 'Dentist in San José de Valderas',
      accent: 'just around the corner',
      lead: `We have been the neighbourhood’s dental clinic for more than 35 years. Dr Jesús Oteo Calatayud opened it in San José de Valderas to look after the people who live here, and the Oteo family still does: we want a trip to the dentist to feel as easy as popping out for an errand. From the centre of the neighbourhood it is ${c.a(c.walk)}-minute walk. [[clinic|Take a look at the clinic]].`,
      ticketFrom: 'From the centre of Valderas',
      mode: 'walk',
      motif: {
        title: 'Illustration of the blocks of San José de Valderas and the walk to Oteo Dental',
        label: 'The neighbourhood on foot',
        caption: 'Blocks, inner courtyards and the walk to Calle Betanzos.',
      },
      route: {
        title: 'From your front door to the surgery, on foot',
        body: [
          `If you live in Valderas, leave the car at home: from the centre of the neighbourhood the clinic is a walk of about ${c.walk} minutes. By car it is ${c.km} km via ${c.via}, around ${c.min} minutes.`,
          `Coming from further afield? The nearest metro station is Joaquín Vilumbrales (Line 10), ${c.jvDist} away as the crow flies, roughly ${c.a(c.jv)}-minute walk. Parque Lisboa (Line 12) and Puerta del Sur (Lines 10 and 12) are just over a kilometre away.`,
        ],
        steps: [
          ['Leave home', 'Every street in the neighbourhood is within walking distance.'],
          ['Calle Sahagún', 'By car, the shortest way in is along Calle Sahagún.'],
          ['Calle Betanzos, 6', 'Unit A. Mónica will welcome you at reception.'],
        ],
      },
      why: {
        title: 'Your long-standing local clinic,',
        accent: 'with today’s technology',
        intro: 'Being the neighbourhood dentist is about more than being close by. It means knowing your history, having your X-rays from years ago to hand and understanding what worries you before you say it.',
        items: [
          ['Over 35 years in Valderas', 'The clinic was born here with a simple idea: quality dentistry for the people of the neighbourhood. That idea hasn’t changed.'],
          ['Familiar faces', 'Álvaro, Marta and Beatriz Oteo Zaccagnini, with Mónica on reception. A family team who greet you by name.'],
          ['Check-ups without the car', `Your annual check-up, a clean or the children’s brace review fit into a spare half-hour: we are ${c.a(c.walk)}-minute walk away.`],
        ],
      },
      treatments: {
        title: 'What the neighbourhood asks us for most',
        intro: 'Families with young children, older patients who want to chew comfortably again and gums that need attention: these are the treatments people in Valderas ask about most.',
        items: [
          { key: 'odontopediatria', text: 'Baby’s first visit (0 to 3 years) and check-ups from age 4: prevention, hygiene and treatment of tooth decay, close to home and school.' },
          { key: 'periodoncia', text: 'Bleeding gums? Digital periodontal probing, deep cleaning with ultrasonic tips and curettes, and a review 30 days later.' },
          { key: 'rehabilitacion', text: 'Lithium disilicate or zirconia crowns, inlays and dentures so that chewing feels comfortable again.' },
        ],
      },
      faqTitle: 'Questions from Valderas residents',
      faqs: [
        ['Where exactly is the clinic?', `At ${c.address}, right in San José de Valderas. From the centre of the neighbourhood it is about ${c.a(c.walk)}-minute walk.`],
        ['Which metro station is closest?', `Joaquín Vilumbrales on Line 10, ${c.jvDist} away in a straight line (about ${c.a(c.jv)}-minute walk). Parque Lisboa (Line 12) is about ${c.pl} minutes on foot and Puerta del Sur (Lines 10 and 12) about ${c.ps}.`],
        ['Do you see babies and young children?', 'Yes. We offer a first visit for babies aged 0 to 3 and check-ups for children from age 4. Find out more about [[odontopediatria|children’s dentistry]].'],
        ['My gums bleed when I brush. Is that normal?', 'It is best not to ignore it: it is usually the first sign of gum inflammation. We measure every pocket with digital periodontal probing and explain what you need. More on [[periodoncia|periodontics]].'],
        ['What are your opening hours?', `We are open ${c.hours}. Closed at weekends.`],
      ],
    }),
  },

  // ─────────────────────────────────────────────────────────────── Alcorcón
  alcorcon: {
    es: (c) => ({
      metaTitle: 'Dentista en Alcorcón · Clínica familiar | Oteo Dental',
      metaDesc: `Clínica dental en Alcorcón desde hace más de 35 años: a ${c.km} km del centro (unos ${c.min} min) y a un paseo del metro L10 y L12. Implantes, Invisalign y estética.`,
      service: 'Dentista en Alcorcón',
      eyebrow: 'Alcorcón · Madrid',
      h1: 'Dentista en Alcorcón',
      accent: 'de una familia de dentistas',
      lead: `Oteo Dental es una clínica dental de Alcorcón, en el barrio de San José de Valderas. Desde el centro son ${c.km} km por ${c.via}: unos ${c.min} minutos en coche. Y si prefieres el metro, Parque Lisboa (L12) y Joaquín Vilumbrales (L10) te dejan a un paseo de la puerta. Detrás de la clínica está la familia Oteo, [[team|tres doctores]] y más de 35 años de oficio en la ciudad.`,
      ticketFrom: 'Desde el centro de Alcorcón',
      mode: 'car',
      motif: {
        title: 'Esquema de las líneas 10 y 12 de metro alrededor de Oteo Dental, con los tiempos a pie desde cada estación',
        label: 'Metro a un paseo',
        caption: 'L10 y L12: tres estaciones a un paseo de la Calle Betanzos.',
      },
      route: {
        title: 'Del centro de Alcorcón a San José de Valderas',
        body: [
          `En coche, ${c.via} une el centro de la ciudad con San José de Valderas: ${c.km} km y unos ${c.min} minutos sin tráfico hasta la Calle Betanzos.`,
          `En metro, coge la L12 en Alcorcón Central y bájate en la siguiente parada, Parque Lisboa: desde allí son unos ${c.pl} minutos a pie. Si vienes por la L10, Joaquín Vilumbrales es la estación más cercana a la clínica, a unos ${c.jv} minutos andando.`,
        ],
        steps: [
          ['Centro de Alcorcón', 'Sales en dirección noreste, hacia San José de Valderas.'],
          ['Calle de Polvoranca', 'El eje que lleva del centro al barrio.'],
          ['Calle Betanzos, 6', 'Local A, en San José de Valderas.'],
        ],
      },
      why: {
        title: 'Una clínica de Alcorcón,',
        accent: 'no una cadena',
        intro: 'Detrás de cada tratamiento hay una familia con nombre y apellidos. La clínica la fundó el Dr. Jesús Oteo Calatayud hace más de 35 años y hoy la sigue la familia Oteo, una de las familias con más dentistas de España.',
        items: [
          ['Somos de aquí', 'Nacimos en Alcorcón y aquí seguimos. Sin franquicias: la clínica es de la familia que te atiende.'],
          ['Todas las especialidades', 'Implantes, ortodoncia, endodoncia, periodoncia, estética y odontopediatría, sin ir de una clínica a otra.'],
          ['Diagnóstico preciso', 'Escáner intraoral de última generación (menos de un minuto), radiografía panorámica y Digital Smile Design.'],
        ],
      },
      treatments: {
        title: 'Los tratamientos más buscados en Alcorcón',
        intro: 'Reponer un diente, alinear la sonrisa sin que se note o aclarar el tono: tres consultas que recibimos a diario de pacientes de toda la ciudad.',
        items: [
          { key: 'implantes', text: 'Implantes de titanio de primera marca colocados por el Dr. Álvaro Oteo, con un 99 % de éxito que la clínica puede demostrar.' },
          { key: 'ortodoncia', text: 'Invisalign o brackets metálicos y estéticos con la Dra. Marta Oteo, Máster en Ortodoncia (UCM) y acreditación Invisalign.' },
          { key: 'estetica', text: 'Blanqueamiento Zoom en una sesión de alrededor de una hora, carillas de porcelana o composite y Digital Smile Design.' },
        ],
      },
      faqTitle: 'Preguntas de pacientes de Alcorcón',
      faqs: [
        ['¿La clínica está en Alcorcón?', `Sí, en la ${c.address}, en el barrio de San José de Valderas. Desde el centro de Alcorcón son ${c.km} km, unos ${c.min} minutos en coche.`],
        ['¿Cómo llego en metro desde el centro?', `Toma la L12 en Alcorcón Central y bájate en Parque Lisboa, la siguiente parada; desde allí son unos ${c.pl} minutos andando. Por la L10, la estación más cercana es Joaquín Vilumbrales, a unos ${c.jv} minutos.`],
        ['¿Quién coloca los implantes?', 'El Dr. Álvaro Oteo Zaccagnini, con Máster en Cirugía, Periodoncia e Implantología por la Universidad de León. La prótesis sobre implantes la planifica la Dra. Beatriz Oteo, Máster en Implanto-prótesis (UCM). Más en [[implantes|implantes dentales]].'],
        ['Ya llevo ortodoncia en otra clínica, ¿podéis darme una segunda opinión?', 'Sí. Revisamos tu caso, te explicamos con calma en qué punto está y qué opciones tienes. Puedes elegir «segunda opinión» como motivo al pedir cita.'],
        ['¿Cómo pido cita?', `Llámanos al ${c.phone}, escríbenos a ${c.email} o usa el formulario de esta página e indícanos si te viene mejor por la mañana o por la tarde.`],
      ],
    }),
    en: (c) => ({
      metaTitle: 'Dentist in Alcorcón · Family dental clinic | Oteo Dental',
      metaDesc: `A dental clinic in Alcorcón for over 35 years: ${c.km} km from the town centre (about ${c.min} min) and a short walk from metro Lines 10 and 12. Implants and Invisalign.`,
      service: 'Dentist in Alcorcón',
      eyebrow: 'Alcorcón · Madrid',
      h1: 'Dentist in Alcorcón',
      accent: 'from a family of dentists',
      lead: `Oteo Dental is a dental clinic in Alcorcón, in the San José de Valderas neighbourhood. From the town centre it is ${c.km} km via ${c.via}, about ${c.min} minutes by car. Prefer the metro? Parque Lisboa (Line 12) and Joaquín Vilumbrales (Line 10) are a short walk from our door. Behind the clinic are the Oteo family, [[team|three dentists]] and more than 35 years of work in the town.`,
      ticketFrom: 'From Alcorcón town centre',
      mode: 'car',
      motif: {
        title: 'Diagram of metro Lines 10 and 12 around Oteo Dental, with walking times from each station',
        label: 'Metro within walking distance',
        caption: 'Lines 10 and 12: three stations a short walk from Calle Betanzos.',
      },
      route: {
        title: 'From Alcorcón centre to San José de Valderas',
        body: [
          `By car, ${c.via} links the town centre with San José de Valderas: ${c.km} km and about ${c.min} minutes without traffic to Calle Betanzos.`,
          `By metro, take Line 12 at Alcorcón Central and get off at the next stop, Parque Lisboa; from there it is about ${c.a(c.pl)}-minute walk. On Line 10, Joaquín Vilumbrales is the closest station to the clinic, roughly ${c.jv} minutes on foot.`,
        ],
        steps: [
          ['Alcorcón centre', 'Head north-east, towards San José de Valderas.'],
          ['Calle de Polvoranca', 'The main street from the centre to the neighbourhood.'],
          ['Calle Betanzos, 6', 'Unit A, in San José de Valderas.'],
        ],
      },
      why: {
        title: 'An Alcorcón clinic,',
        accent: 'not a chain',
        intro: 'Behind every treatment there is a family you can put a name to. Dr Jesús Oteo Calatayud founded the clinic more than 35 years ago and the Oteo family, one of the families with the most dentists in Spain, carries it on today.',
        items: [
          ['We are local', 'We started in Alcorcón and we are still here. No franchise: the clinic belongs to the family who treat you.'],
          ['Every speciality', 'Implants, orthodontics, root canals, gum care, cosmetic and children’s dentistry, without going from clinic to clinic.'],
          ['Accurate diagnosis', 'A state-of-the-art intraoral scanner (under a minute), panoramic X-rays and Digital Smile Design.'],
        ],
      },
      treatments: {
        title: 'The most requested treatments in Alcorcón',
        intro: 'Replacing a tooth, straightening a smile discreetly or brightening its shade: three things patients from all over town ask us about every day.',
        items: [
          { key: 'implantes', text: 'Premium titanium implants placed by Dr Álvaro Oteo, with a 99% success rate the clinic can document.' },
          { key: 'ortodoncia', text: 'Invisalign or metal and ceramic braces with Dr Marta Oteo, who holds a Master’s in Orthodontics (UCM) and Invisalign accreditation.' },
          { key: 'estetica', text: 'Zoom whitening in a session of about an hour, porcelain or composite veneers and Digital Smile Design.' },
        ],
      },
      faqTitle: 'Questions from patients in Alcorcón',
      faqs: [
        ['Is the clinic in Alcorcón?', `Yes, at ${c.address}, in the San José de Valderas neighbourhood. From Alcorcón town centre it is ${c.km} km, about ${c.min} minutes by car.`],
        ['How do I get there by metro from the centre?', `Take Line 12 at Alcorcón Central and get off at Parque Lisboa, the next stop; from there it is about ${c.pl} minutes on foot. On Line 10, the nearest station is Joaquín Vilumbrales, about ${c.jv} minutes away.`],
        ['Who places the implants?', 'Dr Álvaro Oteo Zaccagnini, who holds a Master’s in Surgery, Periodontics and Implantology from the University of León. The implant-supported teeth are planned by Dr Beatriz Oteo, Master’s in Implant Prosthodontics (UCM). More on [[implantes|dental implants]].'],
        ['I already wear a brace from another clinic. Can you give me a second opinion?', 'Yes. We review your case and calmly explain where your treatment stands and what your options are. Just choose “second opinion” as the reason when you book.'],
        ['How do I book?', `Call us on ${c.phone}, email ${c.email} or use the form on this page and tell us whether mornings or afternoons suit you best.`],
      ],
    }),
  },

  // ───────────────────────────────────────────────────────────────── Aluche
  aluche: {
    es: (c) => ({
      metaTitle: `Dentista cerca de Aluche · ${c.min} min por la A-5 | Oteo Dental`,
      metaDesc: `Desde Aluche, Oteo Dental está a ${c.km} km por la A-5, unos ${c.min} min en coche. Clínica familiar con más de 35 años, abierta hasta las ${c.late} de lunes a jueves.`,
      service: 'Dentista para pacientes de Aluche (Madrid)',
      eyebrow: 'Aluche · Latina · Madrid',
      h1: 'Dentista para Aluche',
      accent: `a ${c.min} minutos por la A-5`,
      lead: `Desde Aluche, salir hacia Alcorcón por la A-5 es cuestión de minutos: ${c.km} km y unos ${c.min} minutos sin tráfico hasta la Calle Betanzos, sin cruzar el centro de Madrid. Al otro lado te espera una clínica familiar con más de 35 años, un equipo que no cambia de una visita a otra y horario de tarde hasta las ${c.late}.`,
      ticketFrom: 'Desde Aluche',
      mode: 'car',
      motif: {
        title: 'Ilustración de la A-5 en perspectiva, con los hitos kilométricos que separan Aluche de Oteo Dental',
        label: 'Por la A-5',
        caption: 'Hitos kilométricos de la A-5: de Aluche a la clínica sin entrar en el centro.',
      },
      route: {
        title: 'De Aluche a San José de Valderas, por la autovía',
        body: [
          `Desde Aluche te incorporas a la A-5 en dirección a Alcorcón y, tras ${c.km} km de autovía, la dejas al llegar a San José de Valderas. En total, unos ${c.min} minutos sin tráfico; en hora punta, calcula algo más.`,
          `Si prefieres el transporte público, la estación más cercana a la clínica es Joaquín Vilumbrales, de la línea 10, a unos ${c.jv} minutos andando. Puerta del Sur (L10 y L12) también queda a un paseo.`,
        ],
        steps: [
          ['Aluche', 'Te incorporas a la A-5 en dirección suroeste.'],
          ['A-5', `${c.km} km de autovía, sin pasar por el centro de Madrid.`],
          ['San José de Valderas', 'Dejas la autovía y en un par de minutos estás en la Calle Betanzos.'],
        ],
      },
      why: {
        title: 'Diez minutos que',
        accent: 'merecen la pena',
        intro: 'En Madrid hay dentistas en cada esquina. Si cruzas la A-5 hasta Alcorcón es porque buscas otra cosa: que te escuchen, que te lo expliquen todo y tratar siempre con el mismo equipo.',
        items: [
          ['Citas al salir del trabajo', `De lunes a jueves atendemos hasta las ${c.late}: da tiempo a salir de la oficina, coger la A-5 y llegar.`],
          ['El mismo equipo de principio a fin', 'Álvaro, Marta y Beatriz Oteo conocen tu caso y lo siguen visita a visita.'],
          ['Presupuesto claro y por escrito', 'Te explicamos las opciones con calma y te entregamos un presupuesto detallado, sin compromiso. Pregúntanos por el pago a plazos.'],
        ],
      },
      treatments: {
        title: 'Por lo que más se viene desde Aluche',
        intro: 'Quien cruza la autovía suele venir buscando un resultado concreto. Estos son los tratamientos que más se buscan desde este lado de Madrid.',
        items: [
          { key: 'estetica', text: 'Carillas de porcelana hechas por un laboratorio que consideramos el mejor de España, o de composite sin tocar el diente, con Digital Smile Design.' },
          { key: 'ortodoncia', text: 'Alineadores Invisalign para adultos que no quieren llevar nada fijo, con la Dra. Marta Oteo (acreditación Invisalign).' },
          { key: 'endodoncia', text: 'Si una muela duele, la Dra. Beatriz Oteo, Máster en Endodoncia (UCM), limpia, desinfecta y sella el conducto con gutapercha para salvarla.' },
        ],
      },
      faqTitle: 'Dudas de pacientes de Aluche',
      faqs: [
        ['¿Cuánto se tarda desde Aluche hasta la clínica?', `Unos ${c.min} minutos en coche sin tráfico: ${c.km} km por la A-5 hasta San José de Valderas, en Alcorcón. En hora punta, cuenta con algo más de margen.`],
        ['¿Se puede llegar en transporte público?', `Sí. La estación más cercana a la clínica es Joaquín Vilumbrales (línea 10), a unos ${c.jv} minutos a pie. Puerta del Sur, con las líneas 10 y 12, está a unos ${c.ps} minutos.`],
        ['¿Tenéis citas por la tarde?', `Sí: atendemos ${c.hours}. En el formulario puedes indicar si prefieres mañana o tarde.`],
        ['¿Hacéis carillas de porcelana?', 'Sí, de porcelana y de composite. Antes de empezar diseñamos tu nueva sonrisa con Digital Smile Design para que veas el resultado. Más en [[estetica|estética dental]].'],
        ['Me duele una muela, ¿me podéis ver pronto?', `Llámanos al ${c.phone} o marca en el formulario que necesitas que te atiendan de urgencia, y te buscamos hueco cuanto antes.`],
      ],
    }),
    en: (c) => ({
      metaTitle: `Dentist near Aluche · ${c.min} min via the A-5 | Oteo Dental`,
      metaDesc: `From Aluche, Oteo Dental is ${c.km} km along the A-5, about ${c.min} min by car. A family clinic with 35+ years’ experience, open until ${c.late} Monday to Thursday.`,
      service: 'Dentist for patients from Aluche (Madrid)',
      eyebrow: 'Aluche · Latina · Madrid',
      h1: 'Dentist for Aluche',
      accent: `${c.min} minutes along the A-5`,
      lead: `From Aluche, heading out to Alcorcón on the A-5 takes minutes: ${c.km} km and about ${c.min} minutes without traffic to Calle Betanzos, without crossing central Madrid. Waiting at the other end is a family clinic with more than 35 years behind it, a team that doesn’t change from one visit to the next and evening appointments until ${c.late}.`,
      ticketFrom: 'From Aluche',
      mode: 'car',
      motif: {
        title: 'Illustration of the A-5 in perspective, with the kilometre posts between Aluche and Oteo Dental',
        label: 'Along the A-5',
        caption: 'Kilometre posts on the A-5: from Aluche to the clinic without going into the city centre.',
      },
      route: {
        title: 'From Aluche to San José de Valderas, by motorway',
        body: [
          `From Aluche, join the A-5 towards Alcorcón and, after ${c.km} km, leave it as you reach San José de Valderas. That is about ${c.min} minutes without traffic; allow a little longer at rush hour.`,
          `If you prefer public transport, the closest station to the clinic is Joaquín Vilumbrales on Line 10, about ${c.a(c.jv)}-minute walk away. Puerta del Sur (Lines 10 and 12) is within walking distance too.`,
        ],
        steps: [
          ['Aluche', 'Join the A-5 heading south-west.'],
          ['A-5', `${c.km} km of motorway, bypassing central Madrid.`],
          ['San José de Valderas', 'Leave the motorway and you are on Calle Betanzos in a couple of minutes.'],
        ],
      },
      why: {
        title: 'Ten minutes',
        accent: 'well spent',
        intro: 'There is a dentist on every corner in Madrid. If you take the A-5 out to Alcorcón, it is because you are after something else: to be listened to, to have everything explained and to see the same team every time.',
        items: [
          ['After-work appointments', `Monday to Thursday we see patients until ${c.late}: time enough to leave the office, take the A-5 and get here.`],
          ['The same team from start to finish', 'Álvaro, Marta and Beatriz Oteo know your case and follow it visit after visit.'],
          ['A clear written quote', 'We explain your options calmly and give you a detailed quote with no obligation. Ask us about paying in instalments.'],
        ],
      },
      treatments: {
        title: 'Why people drive over from Aluche',
        intro: 'Anyone who crosses the motorway usually comes for a specific result. These are the treatments most sought after from this side of Madrid.',
        items: [
          { key: 'estetica', text: 'Porcelain veneers made by a laboratory we consider the best in Spain, or composite veneers that leave the tooth untouched, planned with Digital Smile Design.' },
          { key: 'ortodoncia', text: 'Invisalign aligners for adults who don’t want anything fixed to their teeth, with Dr Marta Oteo (Invisalign accredited).' },
          { key: 'endodoncia', text: 'If a tooth aches, Dr Beatriz Oteo, Master’s in Endodontics (UCM), cleans, disinfects and seals the canal with gutta-percha to save it.' },
        ],
      },
      faqTitle: 'Questions from patients in Aluche',
      faqs: [
        ['How long does it take from Aluche to the clinic?', `About ${c.min} minutes by car without traffic: ${c.km} km along the A-5 to San José de Valderas, in Alcorcón. At rush hour, allow a little extra time.`],
        ['Can I get there by public transport?', `Yes. The nearest station to the clinic is Joaquín Vilumbrales (Line 10), about ${c.a(c.jv)}-minute walk. Puerta del Sur, on Lines 10 and 12, is about ${c.ps} minutes away.`],
        ['Do you have afternoon appointments?', `Yes: we are open ${c.hours}. On the form you can tell us whether you prefer mornings or afternoons.`],
        ['Do you do porcelain veneers?', 'Yes, both porcelain and composite. Before we start, we design your new smile with Digital Smile Design so you can see the result. More on [[estetica|cosmetic dentistry]].'],
        ['I have toothache. Can you see me soon?', `Call us on ${c.phone} or tick “I need to be seen urgently” on the form and we will find you a slot as soon as we can.`],
      ],
    }),
  },

  // ──────────────────────────────────────────────────────────────── Leganés
  leganes: {
    es: (c) => ({
      metaTitle: `Dentista cerca de Leganés · a ${c.min} min | Oteo Dental`,
      metaDesc: `Desde Leganés, Oteo Dental está a ${c.km} km por ${c.via} (unos ${c.min} min) y bien comunicada por MetroSur. Periodoncia, implantes y cirugía oral en familia.`,
      service: 'Dentista para pacientes de Leganés',
      eyebrow: 'Leganés · Sur de Madrid',
      h1: 'Dentista para Leganés',
      accent: 'con MetroSur a la puerta',
      lead: `Leganés y San José de Valderas están más cerca de lo que parece: ${c.km} km por ${c.via}, unos ${c.min} minutos en coche, sin pasar por la M-40. Y si vienes en metro, la línea 12 te deja en Puerta del Sur. Al llegar, una clínica familiar con más de 35 años y un equipo que se toma en serio la salud de tus encías.`,
      ticketFrom: 'Desde el centro de Leganés',
      mode: 'car',
      motif: {
        title: 'Ilustración de parcelas de huerta con surcos, en guiño al pasado hortelano de Leganés, cruzadas por la carretera hasta Oteo Dental',
        label: 'Huertas',
        caption: 'Surcos de huerta, en guiño al apodo «pepinero» de Leganés.',
      },
      route: {
        title: 'De Leganés a la Calle Betanzos',
        body: [
          `En coche, sales de Leganés por la M-402 y enlazas con la M-406 hacia Alcorcón: ${c.km} km y unos ${c.min} minutos sin tráfico hasta San José de Valderas.`,
          `En metro, la línea 12 (MetroSur) te lleva desde Leganés hasta Puerta del Sur sin transbordos; desde allí son unos ${c.ps} minutos andando. Si quieres caminar menos, cambia a la L10 y baja una parada más, en Joaquín Vilumbrales, a unos ${c.jv} minutos de la clínica.`,
        ],
        steps: [
          ['Centro de Leganés', 'Sales por la M-402, en dirección oeste.'],
          ['M-406', 'Enlazas hacia Alcorcón sin tocar la M-40.'],
          ['San José de Valderas', 'Entras al barrio y llegas a la Calle Betanzos.'],
        ],
      },
      why: {
        title: 'Encías sanas,',
        accent: 'dientes para toda la vida',
        intro: 'Muchos problemas de dientes empiezan en las encías y en el hueso que los sostiene. Por eso dedicamos tiempo a diagnosticarlos bien y a mantenerlos sanos año tras año.',
        items: [
          ['Diagnóstico a fondo', 'Radiografías, panorámica, fotografías y sondaje periodontal digital para medir cada bolsa. En casos agresivos, estudio microbiológico.'],
          ['Cirugía con experiencia', 'Más de 10 años en cirugía oral: muelas del juicio, quistes, injertos de encía y de hueso.'],
          ['Seguimiento real', 'Tras el curetaje, reevaluación a los 30 días y un plan de mantenimiento para que el problema no vuelva.'],
        ],
      },
      treatments: {
        title: 'Lo que más se busca desde Leganés',
        intro: 'Encías que sangran, una muela del juicio que molesta o un diente que falta: tres consultas que nos llegan a menudo desde el sur.',
        items: [
          { key: 'periodoncia', text: 'Curetaje con ultrasonidos y curetas, reevaluación a los 30 días y mantenimiento. Y, si hace falta, un antibiótico pautado según el estudio microbiológico.' },
          { key: 'cirugia', text: 'Extracción de muelas del juicio y de quistes, y cirugía regenerativa, con más de 10 años de experiencia.' },
          { key: 'implantes', text: 'Si falta hueso, regeneración con hueso del propio paciente y un sustituto óseo para colocar el implante en su posición correcta.' },
        ],
      },
      faqTitle: 'Dudas de pacientes de Leganés',
      faqs: [
        ['¿A qué distancia estáis de Leganés?', `A ${c.km} km del centro de Leganés por ${c.via}: unos ${c.min} minutos en coche sin tráfico. La clínica está en la ${c.address}.`],
        ['¿Puedo ir en MetroSur?', `Sí. La línea 12 une Leganés con Puerta del Sur sin transbordos; desde la estación son unos ${c.ps} minutos andando. También puedes seguir una parada en la L10 hasta Joaquín Vilumbrales, a unos ${c.jv} minutos.`],
        ['Me han dicho que tengo periodontitis, ¿qué hacéis?', 'Primero, un estudio completo: radiografías, panorámica y sondaje periodontal digital. Después, curetaje por zonas, reevaluación a los 30 días y mantenimiento. Más en [[periodoncia|periodoncia]].'],
        ['¿Sacáis muelas del juicio?', 'Sí. El Dr. Álvaro Oteo, con Máster en Cirugía, Periodoncia e Implantología, se encarga de las extracciones de cordales y de la cirugía oral. Más en [[cirugia|cirugía oral]].'],
        ['¿Me dais el presupuesto por escrito?', 'Sí. Tras la valoración te explicamos las opciones y te entregamos un presupuesto detallado por escrito, sin compromiso. Puedes consultar [[pricing|cómo trabajamos los presupuestos]].'],
      ],
    }),
    en: (c) => ({
      metaTitle: `Dentist near Leganés · ${c.min} min away | Oteo Dental`,
      metaDesc: `From Leganés, Oteo Dental is ${c.km} km via ${c.via} (about ${c.min} min) and well connected by MetroSur. Gum care, implants and oral surgery from a family team.`,
      service: 'Dentist for patients from Leganés',
      eyebrow: 'Leganés · South of Madrid',
      h1: 'Dentist for Leganés',
      accent: 'with MetroSur to the door',
      lead: `Leganés and San José de Valderas are closer than you might think: ${c.km} km via ${c.via}, about ${c.min} minutes by car, without touching the M-40. Coming by metro? Line 12 drops you at Puerta del Sur. When you arrive, you will find a family clinic with more than 35 years behind it and a team that takes the health of your gums seriously.`,
      ticketFrom: 'From Leganés town centre',
      mode: 'car',
      motif: {
        title: 'Illustration of market-garden plots with furrows, a nod to Leganés’ farming past, crossed by the road to Oteo Dental',
        label: 'Market gardens',
        caption: 'Furrowed plots, a nod to Leganés’ market-garden past and its “pepineros” nickname.',
      },
      route: {
        title: 'From Leganés to Calle Betanzos',
        body: [
          `By car, leave Leganés on the M-402 and join the M-406 towards Alcorcón: ${c.km} km and about ${c.min} minutes without traffic to San José de Valderas.`,
          `By metro, Line 12 (MetroSur) runs from Leganés to Puerta del Sur with no changes; from there it is about ${c.a(c.ps)}-minute walk. To walk less, change to Line 10 and ride one more stop to Joaquín Vilumbrales, about ${c.jv} minutes from the clinic.`,
        ],
        steps: [
          ['Leganés centre', 'Leave on the M-402, heading west.'],
          ['M-406', 'Link up towards Alcorcón without using the M-40.'],
          ['San José de Valderas', 'Into the neighbourhood and on to Calle Betanzos.'],
        ],
      },
      why: {
        title: 'Healthy gums,',
        accent: 'teeth for life',
        intro: 'Many dental problems start in the gums and the bone that holds the teeth. That is why we take the time to diagnose them properly and keep them healthy year after year.',
        items: [
          ['A thorough diagnosis', 'X-rays, a panoramic scan, photographs and digital periodontal probing to measure every pocket. In aggressive cases, a microbiological test.'],
          ['Experienced surgery', 'More than 10 years of oral surgery: wisdom teeth, cysts, gum and bone grafts.'],
          ['Proper follow-up', 'After deep cleaning, a review at 30 days and a maintenance plan so the problem doesn’t come back.'],
        ],
      },
      treatments: {
        title: 'What patients from Leganés ask for most',
        intro: 'Bleeding gums, a troublesome wisdom tooth or a missing tooth: three things that often bring patients up from the south.',
        items: [
          { key: 'periodoncia', text: 'Deep cleaning with ultrasonic tips and curettes, a 30-day review and maintenance. If needed, an antibiotic chosen from the microbiological test.' },
          { key: 'cirugia', text: 'Removal of wisdom teeth and cysts, and regenerative surgery, with more than 10 years of experience.' },
          { key: 'implantes', text: 'If there isn’t enough bone, we regenerate it with the patient’s own bone and a bone substitute so the implant sits in the right position.' },
        ],
      },
      faqTitle: 'Questions from patients in Leganés',
      faqs: [
        ['How far are you from Leganés?', `${c.km} km from the centre of Leganés via ${c.via}: about ${c.min} minutes by car without traffic. The clinic is at ${c.address}.`],
        ['Can I come by MetroSur?', `Yes. Line 12 links Leganés with Puerta del Sur with no changes; from the station it is about ${c.a(c.ps)}-minute walk. You can also ride one stop on Line 10 to Joaquín Vilumbrales, about ${c.jv} minutes away.`],
        ['I’ve been told I have periodontitis. What do you do?', 'First, a full assessment: X-rays, a panoramic scan and digital periodontal probing. Then deep cleaning in stages, a review after 30 days and maintenance. More on [[periodoncia|periodontics]].'],
        ['Do you take out wisdom teeth?', 'Yes. Dr Álvaro Oteo, who holds a Master’s in Surgery, Periodontics and Implantology, handles wisdom tooth extractions and oral surgery. More on [[cirugia|oral surgery]].'],
        ['Will I get a written quote?', 'Yes. After the assessment we explain your options and give you a detailed written quote, with no obligation. See [[pricing|how our quotes work]].'],
      ],
    }),
  },

  // ─────────────────────────────────────────────────────────── Villaviciosa
  villaviciosa: {
    es: (c) => ({
      metaTitle: 'Dentista cerca de Villaviciosa de Odón | Oteo Dental',
      metaDesc: `De Villaviciosa de Odón a Oteo Dental hay ${c.km} km por ${c.via}: unos ${c.min} min. Odontopediatría, ortodoncia e implantes en una clínica familiar.`,
      service: 'Dentista para pacientes de Villaviciosa de Odón',
      eyebrow: 'Villaviciosa de Odón · Oeste de Madrid',
      h1: 'Dentista para Villaviciosa de Odón',
      accent: `a ${c.min} minutos de casa`,
      lead: `Desde Villaviciosa de Odón bajas a Alcorcón por ${c.via}: ${c.km} km y unos ${c.min} minutos hasta San José de Valderas. Te espera una clínica familiar con más de 35 años en la que cabe toda la casa, desde la primera revisión de los peques hasta los implantes de los abuelos.`,
      ticketFrom: 'Desde Villaviciosa de Odón',
      mode: 'car',
      motif: {
        title: 'Ilustración de curvas de nivel y una carretera que serpentea entre lomas, del oeste de Madrid hasta Oteo Dental',
        label: 'Lomas del oeste',
        caption: 'Curvas de nivel entre lomas: la bajada desde Villaviciosa hacia Alcorcón.',
      },
      route: {
        title: 'De Villaviciosa a Alcorcón, sin entrar en Madrid',
        body: [
          `Sales de Villaviciosa por la M-506 hacia el este, enlazas con la M-50 y tomas la A-5 un tramo corto hasta San José de Valderas. Son ${c.km} km, unos ${c.min} minutos sin tráfico.`,
          'Es un trayecto de circunvalación: no hace falta acercarse a la M-40 ni al centro de Madrid, así que la cita encaja bien antes de recoger a los niños o al volver del trabajo.',
        ],
        steps: [
          ['Villaviciosa de Odón', 'Sales por la M-506, dirección este.'],
          ['M-50', 'Enlazas con la circunvalación hacia la A-5.'],
          ['San José de Valderas', 'Un tramo corto de la A-5 y llegas a la Calle Betanzos.'],
        ],
      },
      why: {
        title: 'Una clínica para',
        accent: 'toda la familia',
        intro: 'Cuando vienes de fuera, ayuda que toda la familia se pueda tratar en el mismo sitio, con el mismo equipo y con citas que se puedan encadenar.',
        items: [
          ['Desde el primer diente', 'Primera visita del bebé (0 a 3 años), revisiones infantiles y prevención de maloclusiones.'],
          ['Ortodoncia a cualquier edad', 'Brackets para los niños e Invisalign para los adultos, con la Dra. Marta Oteo, Máster en Ortodoncia (UCM).'],
          ['Formados muy cerca de ti', 'Álvaro y Marta Oteo se licenciaron en la Universidad Europea de Madrid, con campus en Villaviciosa de Odón. Hoy Álvaro es profesor del Máster en Odontología Estética de la Complutense.'],
        ],
      },
      treatments: {
        title: 'Lo que más se busca desde Villaviciosa',
        intro: 'Familias con niños en edad de revisiones y de ortodoncia, y adultos que quieren reponer dientes: así son muchas de las consultas que llegan desde el oeste.',
        items: [
          { key: 'odontopediatria', text: 'Prevención, educación e higiene dental para que tus hijos crezcan con dientes sanos, y tratamiento de la caries infantil.' },
          { key: 'ortodoncia', text: 'Brackets metálicos o estéticos, la técnica más utilizada en niños, y alineadores Invisalign para quien no quiere llevar nada fijo.' },
          { key: 'implantes', text: 'Implantes de titanio para reponer piezas perdidas, con un 99 % de éxito que la clínica puede demostrar.' },
        ],
      },
      faqTitle: 'Dudas de pacientes de Villaviciosa de Odón',
      faqs: [
        ['¿Cómo se llega desde Villaviciosa de Odón?', `Por ${c.via}: ${c.km} km y unos ${c.min} minutos en coche sin tráfico hasta la ${c.address}.`],
        ['¿Atendéis a niños pequeños?', 'Sí. Hacemos la primera visita del bebé, de 0 a 3 años, y revisiones a partir de los 4. Más en [[odontopediatria|odontopediatría]].'],
        ['¿A qué edad conviene revisar la ortodoncia de un niño?', 'No hay una edad única: depende de cómo crecen los huesos y de cómo salen los dientes. Puedes pedir una «valoración para ortodoncia infantil» y la Dra. Marta Oteo te dirá si hay que actuar o esperar. Más en [[ortodoncia|ortodoncia]].'],
        ['¿Puedo traer a varios miembros de la familia el mismo día?', 'Sí. Dinos al pedir cita a cuántas personas tenemos que ver e intentamos encadenar las visitas.'],
        ['¿Abrís los viernes por la tarde?', `Los viernes atendemos hasta las ${c.fri}; de lunes a jueves, hasta las ${c.late}.`],
      ],
    }),
    en: (c) => ({
      metaTitle: 'Dentist near Villaviciosa de Odón | Oteo Dental',
      metaDesc: `From Villaviciosa de Odón to Oteo Dental: ${c.km} km via ${c.via}, about ${c.min} min. Children’s dentistry, orthodontics and implants at a family clinic.`,
      service: 'Dentist for patients from Villaviciosa de Odón',
      eyebrow: 'Villaviciosa de Odón · West of Madrid',
      h1: 'Dentist for Villaviciosa de Odón',
      accent: `${c.min} minutes from home`,
      lead: `From Villaviciosa de Odón you drive down to Alcorcón via ${c.via}: ${c.km} km and about ${c.min} minutes to San José de Valderas. Waiting for you is a family clinic with more than 35 years behind it and room for the whole household, from the little ones’ first check-up to their grandparents’ implants.`,
      ticketFrom: 'From Villaviciosa de Odón',
      mode: 'car',
      motif: {
        title: 'Illustration of contour lines and a road winding between low hills, from west Madrid to Oteo Dental',
        label: 'Western hills',
        caption: 'Contour lines between the hills: the drive down from Villaviciosa towards Alcorcón.',
      },
      route: {
        title: 'From Villaviciosa to Alcorcón, bypassing Madrid',
        body: [
          `Leave Villaviciosa on the M-506 heading east, join the M-50 and take a short stretch of the A-5 to San José de Valderas. It is ${c.km} km, about ${c.min} minutes without traffic.`,
          'It is an orbital route: there is no need to go near the M-40 or central Madrid, so an appointment fits in nicely before the school run or on the way home from work.',
        ],
        steps: [
          ['Villaviciosa de Odón', 'Leave on the M-506, heading east.'],
          ['M-50', 'Join the ring road towards the A-5.'],
          ['San José de Valderas', 'A short stretch of the A-5 brings you to Calle Betanzos.'],
        ],
      },
      why: {
        title: 'A clinic for',
        accent: 'the whole family',
        intro: 'When you travel in, it helps if the whole family can be treated in one place, by the same team, with appointments that can be booked back to back.',
        items: [
          ['From the very first tooth', 'Baby’s first visit (0 to 3 years), children’s check-ups and early prevention of bite problems.'],
          ['Orthodontics at any age', 'Braces for children and Invisalign for adults, with Dr Marta Oteo, Master’s in Orthodontics (UCM).'],
          ['Trained just down the road', 'Álvaro and Marta Oteo graduated from the Universidad Europea de Madrid, whose campus is in Villaviciosa de Odón. Álvaro now teaches on the Complutense University’s Master’s in Aesthetic Dentistry.'],
        ],
      },
      treatments: {
        title: 'What families from Villaviciosa look for',
        intro: 'Families with children at check-up and brace age, and adults looking to replace teeth: that is what many of the enquiries from the west look like.',
        items: [
          { key: 'odontopediatria', text: 'Prevention, education and good brushing habits so your children grow up with healthy teeth, plus treatment of tooth decay.' },
          { key: 'ortodoncia', text: 'Metal or ceramic braces, the technique most used with children, and Invisalign aligners for anyone who prefers nothing fixed.' },
          { key: 'implantes', text: 'Titanium implants to replace missing teeth, with a 99% success rate the clinic can document.' },
        ],
      },
      faqTitle: 'Questions from patients in Villaviciosa de Odón',
      faqs: [
        ['How do I get there from Villaviciosa de Odón?', `Via ${c.via}: ${c.km} km and about ${c.min} minutes by car without traffic to ${c.address}.`],
        ['Do you see young children?', 'Yes. We offer a first visit for babies aged 0 to 3 and check-ups from age 4. More on [[odontopediatria|children’s dentistry]].'],
        ['At what age should a child have an orthodontic check?', 'There is no single age: it depends on how the jaws grow and how the teeth come through. Book a “children’s orthodontic assessment” and Dr Marta Oteo will tell you whether to act now or wait. More on [[ortodoncia|orthodontics]].'],
        ['Can I bring several family members on the same day?', 'Yes. Tell us how many people we need to see when you book and we will try to schedule the visits back to back.'],
        ['Are you open on Friday afternoons?', `On Fridays we are open until ${c.fri}; Monday to Thursday, until ${c.late}.`],
      ],
    }),
  },

  // ─────────────────────────────────────────────────────────────── Móstoles
  mostoles: {
    es: (c) => ({
      metaTitle: `Dentista cerca de Móstoles · ${c.min} min por la A-5 | Oteo Dental`,
      metaDesc: `Desde Móstoles, Oteo Dental está a ${c.km} km por la A-5 (unos ${c.min} min) o a un viaje directo en la L12. Implantes, coronas y blanqueamiento Zoom en familia.`,
      service: 'Dentista para pacientes de Móstoles',
      eyebrow: 'Móstoles · Suroeste de Madrid',
      h1: 'Dentista para Móstoles',
      accent: 'a una línea de metro',
      lead: `Móstoles y Alcorcón comparten autovía y metro. Por la A-5 son ${c.km} km, unos ${c.min} minutos en coche; por la línea 12 (MetroSur), un viaje sin transbordos hasta Parque Lisboa o Puerta del Sur. Al final del trayecto, una clínica familiar con más de 35 años y especial dedicación a reponer dientes perdidos.`,
      ticketFrom: 'Desde el centro de Móstoles',
      mode: 'car',
      motif: {
        title: 'Esquema del anillo de MetroSur (línea 12) que une Móstoles, Alcorcón, Leganés, Getafe y Fuenlabrada, con Oteo Dental junto a Puerta del Sur',
        label: 'MetroSur',
        caption: 'El anillo de la L12: de Móstoles a Puerta del Sur sin transbordos.',
      },
      route: {
        title: 'De Móstoles a San José de Valderas',
        body: [
          `En coche, desde el centro de Móstoles tomas la A-5 en dirección Madrid y la dejas al llegar a San José de Valderas: ${c.km} km, unos ${c.min} minutos sin tráfico.`,
          `En metro, sube a la L12 en Móstoles Central y bájate en Parque Lisboa, ya en Alcorcón; desde allí son unos ${c.pl} minutos andando hasta la clínica.`,
        ],
        steps: [
          ['Centro de Móstoles', 'Sales hacia la A-5, dirección Madrid.'],
          ['A-5', `${c.km} km en total, la mayor parte por autovía.`],
          ['San José de Valderas', 'Dejas la autovía junto al barrio y llegas a la Calle Betanzos.'],
        ],
      },
      why: {
        title: 'Reponer un diente',
        accent: 'sin prisas y sin sorpresas',
        intro: 'Perder una pieza trastoca la vida diaria: masticar, sonreír, hablar. Nuestro objetivo es devolverte función y estética de forma duradera, y explicarte cada paso antes de darlo.',
        items: [
          ['Implantes de primera marca', 'Titanio de una de las mejores marcas del mercado y un 99 % de éxito que la clínica puede demostrar.'],
          ['Dos especialidades, un plan', 'El Dr. Álvaro Oteo coloca el implante y la Dra. Beatriz Oteo, Máster en Implanto-prótesis (UCM), diseña la corona.'],
          ['Materiales que no se notan', 'Coronas de disilicato de litio o zirconio, sin metal: sin bandas oscuras en la encía.'],
        ],
      },
      treatments: {
        title: 'Lo que más se busca desde Móstoles',
        intro: 'Reponer piezas, recuperar dientes muy dañados y aclarar el tono de la sonrisa: tres consultas que nos llegan a menudo desde Móstoles.',
        items: [
          { key: 'implantes', text: 'Un implante de titanio que se integra en el hueso y una corona encima: la forma más duradera de reponer un diente perdido.' },
          { key: 'rehabilitacion', text: 'Coronas de disilicato o zirconio e incrustaciones que conservan al máximo el diente sano, en lugar de limarlo para un puente.' },
          { key: 'estetica', text: 'Blanqueamiento Zoom: una sesión en clínica de alrededor de una hora y, si hace falta, férulas a medida en casa 2 o 3 noches.' },
        ],
      },
      faqTitle: 'Dudas de pacientes de Móstoles',
      faqs: [
        ['¿Cuánto se tarda desde Móstoles?', `Unos ${c.min} minutos en coche sin tráfico: ${c.km} km por la A-5 hasta San José de Valderas, en Alcorcón.`],
        ['¿Se puede ir en metro desde Móstoles?', `Sí. La línea 12 (MetroSur) une Móstoles con Parque Lisboa sin transbordos; desde la estación son unos ${c.pl} minutos a pie. Puerta del Sur, en la misma línea, queda a unos ${c.ps} minutos.`],
        ['Me falta una muela, ¿puente o implante?', 'Depende de tu caso, pero hoy solemos recomendar el implante: el puente obliga a limar los dientes vecinos y con los años puede fracturarse. Te lo explicamos en [[implantes|implantes dentales]].'],
        ['¿Las coronas de disilicato se notan?', 'No llevan metal, así que no aparecen las bandas oscuras de las coronas antiguas y se integran con la encía. Más en [[rehabilitacion|rehabilitación oral]].'],
        ['¿El blanqueamiento daña el esmalte?', 'Suele ser indoloro y no daña el esmalte: el gel libera oxígeno que elimina manchas y pigmentos sin moléculas erosivas. Más en [[estetica|estética dental]].'],
      ],
    }),
    en: (c) => ({
      metaTitle: `Dentist near Móstoles · ${c.min} min via the A-5 | Oteo Dental`,
      metaDesc: `From Móstoles, Oteo Dental is ${c.km} km along the A-5 (about ${c.min} min) or one direct ride on Line 12. Implants, crowns and Zoom whitening from a family team.`,
      service: 'Dentist for patients from Móstoles',
      eyebrow: 'Móstoles · South-west Madrid',
      h1: 'Dentist for Móstoles',
      accent: 'one metro line away',
      lead: `Móstoles and Alcorcón share a motorway and a metro line. Along the A-5 it is ${c.km} km, about ${c.min} minutes by car; on Line 12 (MetroSur), one ride with no changes to Parque Lisboa or Puerta del Sur. At the end of it: a family clinic with more than 35 years behind it and a real commitment to replacing missing teeth well.`,
      ticketFrom: 'From Móstoles town centre',
      mode: 'car',
      motif: {
        title: 'Diagram of the MetroSur loop (Line 12) linking Móstoles, Alcorcón, Leganés, Getafe and Fuenlabrada, with Oteo Dental next to Puerta del Sur',
        label: 'MetroSur',
        caption: 'The Line 12 loop: from Móstoles to Puerta del Sur with no changes.',
      },
      route: {
        title: 'From Móstoles to San José de Valderas',
        body: [
          `By car, from the centre of Móstoles take the A-5 towards Madrid and leave it as you reach San José de Valderas: ${c.km} km, about ${c.min} minutes without traffic.`,
          `By metro, board Line 12 at Móstoles Central and get off at Parque Lisboa, in Alcorcón; from there it is about ${c.a(c.pl)}-minute walk to the clinic.`,
        ],
        steps: [
          ['Móstoles centre', 'Head for the A-5, towards Madrid.'],
          ['A-5', `${c.km} km in all, most of it on the motorway.`],
          ['San José de Valderas', 'Leave the motorway by the neighbourhood and on to Calle Betanzos.'],
        ],
      },
      why: {
        title: 'Replacing a tooth',
        accent: 'calmly, with no surprises',
        intro: 'Losing a tooth upsets everyday life: eating, smiling, speaking. Our aim is to restore function and looks for the long term, and to explain each step before we take it.',
        items: [
          ['Premium implants', 'Titanium from one of the best brands on the market and a 99% success rate the clinic can document.'],
          ['Two specialities, one plan', 'Dr Álvaro Oteo places the implant and Dr Beatriz Oteo, Master’s in Implant Prosthodontics (UCM), designs the crown.'],
          ['Materials nobody notices', 'Metal-free lithium disilicate or zirconia crowns: no dark lines at the gum.'],
        ],
      },
      treatments: {
        title: 'What patients from Móstoles ask for most',
        intro: 'Replacing teeth, rebuilding badly damaged ones and brightening a smile: three enquiries we often receive from Móstoles.',
        items: [
          { key: 'implantes', text: 'A titanium implant that fuses with the bone and a crown on top: the longest-lasting way to replace a missing tooth.' },
          { key: 'rehabilitacion', text: 'Disilicate or zirconia crowns and inlays that keep as much healthy tooth as possible, instead of filing teeth down for a bridge.' },
          { key: 'estetica', text: 'Zoom whitening: one in-clinic session of about an hour and, if needed, custom trays at home for 2 or 3 nights.' },
        ],
      },
      faqTitle: 'Questions from patients in Móstoles',
      faqs: [
        ['How long does it take from Móstoles?', `About ${c.min} minutes by car without traffic: ${c.km} km along the A-5 to San José de Valderas, in Alcorcón.`],
        ['Can I come by metro from Móstoles?', `Yes. Line 12 (MetroSur) runs from Móstoles to Parque Lisboa with no changes; from the station it is about ${c.a(c.pl)}-minute walk. Puerta del Sur, on the same line, is about ${c.ps} minutes away.`],
        ['I’m missing a back tooth. Bridge or implant?', 'It depends on your case, but today we usually recommend an implant: a bridge means filing down the neighbouring teeth and it can fracture over the years. We explain it on [[implantes|dental implants]].'],
        ['Can you tell that someone has disilicate crowns?', 'They contain no metal, so there are none of the dark lines you see with old crowns, and they blend in with the gum. More on [[rehabilitacion|oral rehabilitation]].'],
        ['Does whitening damage the enamel?', 'It is usually painless and does not harm the enamel: the gel releases oxygen that lifts stains and pigments without erosive molecules. More on [[estetica|cosmetic dentistry]].'],
      ],
    }),
  },

  // ─────────────────────────────────────────────────────────────── Boadilla
  boadilla: {
    es: (c) => ({
      metaTitle: 'Dentista cerca de Boadilla del Monte | Oteo Dental',
      metaDesc: `De Boadilla del Monte a Oteo Dental hay ${c.km} km por la M-50 y la A-5, unos ${c.min} min. Estética dental, Invisalign y Digital Smile Design en clínica familiar.`,
      service: 'Dentista para pacientes de Boadilla del Monte',
      eyebrow: 'Boadilla del Monte · Oeste de Madrid',
      h1: 'Dentista para Boadilla del Monte',
      accent: 'tu sonrisa, diseñada primero',
      lead: `Desde Boadilla del Monte, la M-50 y la A-5 te bajan a Alcorcón en unos ${c.min} minutos (${c.km} km). Merece la pena por una forma de trabajar: diseñamos tu sonrisa en digital, te la enseñamos y solo entonces empezamos. Detrás, la experiencia de una familia de dentistas con más de 35 años de clínica.`,
      ticketFrom: 'Desde Boadilla del Monte',
      mode: 'car',
      motif: {
        title: 'Ilustración de un monte de encinas visto desde arriba, atravesado por la M-50 hasta Oteo Dental',
        label: 'Monte de encinas',
        caption: 'Copas de encina vistas desde el aire y la curva de la M-50.',
      },
      route: {
        title: 'De Boadilla a Alcorcón por la M-50',
        body: [
          `Desde Boadilla tomas la M-50 en dirección sur, la sigues hasta enlazar con la A-5 y, tras un tramo corto de autovía, llegas a San José de Valderas. ${c.km} km, unos ${c.min} minutos sin tráfico.`,
          'Es un trayecto casi entero por autovía y sin cruzar cascos urbanos. En hora punta la A-5 puede ir más cargada: calcula algo de margen.',
        ],
        steps: [
          ['Boadilla del Monte', 'Tomas la M-50 en dirección sur.'],
          ['M-50 · A-5', 'Enlazas con la A-5 hacia Madrid.'],
          ['San José de Valderas', 'Dejas la autovía y llegas a la Calle Betanzos.'],
        ],
      },
      why: {
        title: 'Estética que',
        accent: 'no se nota',
        intro: 'Una buena estética dental es la que nadie identifica: dientes que parecen tuyos, encías en armonía y un tono natural. Para conseguirlo, planificamos cada caso antes de tocar un solo diente.',
        items: [
          ['Ves el resultado antes', 'Con Digital Smile Design diseñamos tu nueva sonrisa en el ordenador y la trasladamos después a la boca.'],
          ['Formación en estética', 'El Dr. Álvaro Oteo tiene un Máster en Odontología Estética por la Complutense, donde hoy es profesor.'],
          ['Laboratorio de primer nivel', 'Para las carillas de porcelana trabajamos con un laboratorio que consideramos el mejor de España.'],
        ],
      },
      treatments: {
        title: 'Lo que más se busca desde Boadilla',
        intro: 'Retocar la forma o el color de los dientes, alinearlos sin aparatos visibles o devolver el equilibrio a la encía: así son muchas de las consultas que nos llegan desde Boadilla.',
        items: [
          { key: 'estetica', text: 'Carillas de porcelana o composite, recontorneado, gingivectomía y alargamiento coronario para equilibrar dientes y encías.' },
          { key: 'ortodoncia', text: 'Invisalign: férulas prácticamente invisibles y un plan que te muestra desde el primer día la posición final de tus dientes.' },
          { key: 'periodoncia', text: 'Injertos de encía con tejido del propio paladar para cubrir raíces expuestas: sin rechazo y muy predecibles.' },
        ],
      },
      faqTitle: 'Dudas de pacientes de Boadilla del Monte',
      faqs: [
        ['¿Cuánto se tarda desde Boadilla del Monte?', `Unos ${c.min} minutos en coche sin tráfico: ${c.km} km por la M-50 y la A-5 hasta la ${c.address}.`],
        ['¿Puedo ver cómo quedará mi sonrisa antes de empezar?', 'Sí. Con Digital Smile Design planificamos el tratamiento en un software y te mostramos el resultado final antes de empezar. Más en [[estetica|estética dental]].'],
        ['¿Carillas de porcelana o de composite?', 'Las de porcelana son para toda la vida y corrigen manchas profundas o dientes descolocados; las de composite no requieren tocar el diente, se pueden retirar y necesitan mantenimiento. Te ayudamos a elegir.'],
        ['¿Invisalign sirve para adultos?', 'Sí: es la mejor alternativa para quien no quiere llevar nada fijo. La duración depende de cada caso; la Dra. Marta Oteo tiene acreditación Invisalign. Más en [[ortodoncia|ortodoncia]].'],
        ['Se me ve la raíz de un diente, ¿tiene solución?', 'Muchas veces sí, con un injerto de encía tomado del propio paladar, que no produce rechazo. Puedes ver [[cases|casos reales]] tratados en la clínica.'],
      ],
    }),
    en: (c) => ({
      metaTitle: 'Dentist near Boadilla del Monte | Oteo Dental',
      metaDesc: `From Boadilla del Monte to Oteo Dental is ${c.km} km on the M-50 and A-5, about ${c.min} min. Cosmetic dentistry, Invisalign and Digital Smile Design at a family clinic.`,
      service: 'Dentist for patients from Boadilla del Monte',
      eyebrow: 'Boadilla del Monte · West of Madrid',
      h1: 'Dentist for Boadilla del Monte',
      accent: 'your smile, designed first',
      lead: `From Boadilla del Monte, the M-50 and A-5 bring you down to Alcorcón in about ${c.min} minutes (${c.km} km). It is worth it for the way we work: we design your smile digitally, show it to you, and only then begin. Behind it all is a family of dentists with more than 35 years at the clinic.`,
      ticketFrom: 'From Boadilla del Monte',
      mode: 'car',
      motif: {
        title: 'Illustration of holm-oak woodland seen from above, crossed by the M-50 on the way to Oteo Dental',
        label: 'Holm-oak woodland',
        caption: 'Holm-oak crowns from the air and the curve of the M-50.',
      },
      route: {
        title: 'From Boadilla to Alcorcón on the M-50',
        body: [
          `From Boadilla, take the M-50 south, follow it until it meets the A-5 and, after a short stretch of motorway, you reach San José de Valderas. ${c.km} km, about ${c.min} minutes without traffic.`,
          'It is almost all motorway, without driving through any town centre. The A-5 can be busier at rush hour, so allow a little extra time.',
        ],
        steps: [
          ['Boadilla del Monte', 'Take the M-50 heading south.'],
          ['M-50 · A-5', 'Join the A-5 towards Madrid.'],
          ['San José de Valderas', 'Leave the motorway and arrive at Calle Betanzos.'],
        ],
      },
      why: {
        title: 'Cosmetic work',
        accent: 'nobody notices',
        intro: 'Good cosmetic dentistry is the kind nobody can spot: teeth that look like your own, gums in balance and a natural shade. To get there, we plan each case before touching a single tooth.',
        items: [
          ['See the result first', 'With Digital Smile Design we design your new smile on screen and then transfer it to your mouth.'],
          ['Trained in aesthetics', 'Dr Álvaro Oteo holds a Master’s in Aesthetic Dentistry from the Complutense University, where he now teaches.'],
          ['A top-tier laboratory', 'For porcelain veneers we work with a laboratory we consider the best in Spain.'],
        ],
      },
      treatments: {
        title: 'What patients from Boadilla look for',
        intro: 'Refining the shape or colour of teeth, straightening them without visible braces or rebalancing the gums: that is what many enquiries from Boadilla are about.',
        items: [
          { key: 'estetica', text: 'Porcelain or composite veneers, recontouring, gum reshaping and crown lengthening to balance teeth and gums.' },
          { key: 'ortodoncia', text: 'Invisalign: virtually invisible aligners and a plan that shows you the final position of your teeth from day one.' },
          { key: 'periodoncia', text: 'Gum grafts using tissue from your own palate to cover exposed roots: no rejection and very predictable.' },
        ],
      },
      faqTitle: 'Questions from patients in Boadilla del Monte',
      faqs: [
        ['How long does it take from Boadilla del Monte?', `About ${c.min} minutes by car without traffic: ${c.km} km on the M-50 and A-5 to ${c.address}.`],
        ['Can I see what my smile will look like before we start?', 'Yes. With Digital Smile Design we plan the treatment in specialist software and show you the final result before we begin. More on [[estetica|cosmetic dentistry]].'],
        ['Porcelain or composite veneers?', 'Porcelain veneers last a lifetime and correct deep stains or misaligned teeth; composite veneers don’t require touching the tooth, can be removed and need occasional maintenance. We will help you choose.'],
        ['Is Invisalign suitable for adults?', 'Yes: it is the best option for anyone who doesn’t want anything fixed. Treatment time depends on each case; Dr Marta Oteo is Invisalign accredited. More on [[ortodoncia|orthodontics]].'],
        ['The root of one of my teeth is showing. Can it be fixed?', 'Often, yes, with a gum graft taken from your own palate, which your body won’t reject. See [[cases|real cases]] treated at the clinic.'],
      ],
    }),
  },

  // ──────────────────────────────────────────────────────────── Fuenlabrada
  fuenlabrada: {
    es: (c) => ({
      metaTitle: 'Dentista cerca de Fuenlabrada · Implantes | Oteo Dental',
      metaDesc: `De Fuenlabrada a Oteo Dental hay ${c.km} km por la M-506 y la A-5 (unos ${c.min} min). Implantes, injertos de hueso y endodoncia en una clínica familiar.`,
      service: 'Dentista para pacientes de Fuenlabrada',
      eyebrow: 'Fuenlabrada · Sur de Madrid',
      h1: 'Dentista para Fuenlabrada',
      accent: 'cuando el caso pide experiencia',
      lead: `Desde Fuenlabrada son ${c.km} km por la M-506 y la A-5, unos ${c.min} minutos en coche hasta San José de Valderas. Quien hace el viaje suele venir por un caso que pide manos expertas: un implante con poco hueso, una endodoncia complicada o una cirugía. Para eso estamos: una clínica familiar con más de 35 años y formación de máster en implantes, cirugía, endodoncia, ortodoncia y estética.`,
      ticketFrom: 'Desde el centro de Fuenlabrada',
      mode: 'car',
      motif: {
        title: 'Ilustración geométrica de una fuente labrada octogonal con ondas en el agua, inspirada en el nombre de Fuenlabrada',
        label: 'Fuente labrada',
        caption: 'Una fuente labrada, como la que según la tradición dio nombre a Fuenlabrada.',
      },
      route: {
        title: 'De Fuenlabrada a San José de Valderas',
        body: [
          `En coche, sales de Fuenlabrada por la M-506 en dirección a Móstoles, enlazas con la A-5 hacia Madrid y la dejas en San José de Valderas: ${c.km} km, unos ${c.min} minutos sin tráfico.`,
          `Si prefieres el metro, la línea 12 (MetroSur) también une Fuenlabrada con Parque Lisboa y Puerta del Sur sin transbordos; desde Parque Lisboa son unos ${c.pl} minutos a pie.`,
        ],
        steps: [
          ['Centro de Fuenlabrada', 'Sales por la M-506 hacia Móstoles.'],
          ['A-5', 'Enlazas con la autovía en dirección Madrid.'],
          ['San José de Valderas', 'Dejas la A-5 y llegas a la Calle Betanzos.'],
        ],
      },
      why: {
        title: 'Casos complejos,',
        accent: 'explicados con calma',
        intro: 'Somos un equipo acostumbrado a casos de complejidad media y alta, que se resuelven mejor cuando varios especialistas trabajan juntos. Y que se llevan mejor cuando te explican cada paso.',
        items: [
          ['Regeneración ósea', 'Si no hay hueso suficiente para un implante, lo regeneramos con hueso del propio paciente y un sustituto óseo.'],
          ['Endodoncia con máster', 'La Dra. Beatriz Oteo, Máster en Endodoncia (UCM), trabaja para alargar muchos años la vida de tu diente.'],
          ['Más de 10 años en cirugía', 'Muelas del juicio, quistes y cirugía regenerativa con el Dr. Álvaro Oteo.'],
        ],
      },
      treatments: {
        title: 'Lo que más se busca desde Fuenlabrada',
        intro: 'Implantes que necesitan algo más, dientes que se pueden salvar y cirugías que conviene hacer bien a la primera: los casos que más nos llegan desde el sur.',
        items: [
          { key: 'implantes', text: 'Implantes de titanio con injerto de hueso cuando hace falta, para colocarlos en su posición tridimensional correcta.' },
          { key: 'endodoncia', text: 'Cuando la caries llega al nervio, limpiamos y desinfectamos todo el conducto y lo sellamos con gutapercha para conservar el diente.' },
          { key: 'cirugia', text: 'Extracción de muelas del juicio, de dientes y de quistes, y cirugía regenerativa, con más de 10 años de experiencia.' },
        ],
      },
      faqTitle: 'Dudas de pacientes de Fuenlabrada',
      faqs: [
        ['¿A cuánto estáis de Fuenlabrada?', `A ${c.km} km del centro de Fuenlabrada por la M-506 y la A-5: unos ${c.min} minutos en coche sin tráfico hasta la ${c.address}.`],
        ['¿Se puede llegar en metro?', `Sí. La línea 12 (MetroSur) une Fuenlabrada con Parque Lisboa y Puerta del Sur sin transbordos. Desde Parque Lisboa son unos ${c.pl} minutos andando hasta la clínica.`],
        ['Me han dicho que no tengo hueso para un implante, ¿hay opciones?', 'Muchas veces sí: con una regeneración ósea, usando hueso del propio paciente y un sustituto óseo, se puede colocar el implante en su posición correcta. Más en [[implantes|implantes dentales]].'],
        ['¿Qué marca de implantes usáis?', 'Trabajamos con implantes de titanio de una de las mejores marcas del mercado. En la consulta te damos toda la información sobre el implante que llevará tu caso.'],
        ['¿Una endodoncia duele?', 'Se hace con anestesia y su objetivo es precisamente quitar el dolor y salvar el diente. Más en [[endodoncia|endodoncia]].'],
      ],
    }),
    en: (c) => ({
      metaTitle: 'Dentist near Fuenlabrada · Implants | Oteo Dental',
      metaDesc: `From Fuenlabrada to Oteo Dental is ${c.km} km on the M-506 and A-5 (about ${c.min} min). Implants, bone grafts and root canal treatment at a family clinic.`,
      service: 'Dentist for patients from Fuenlabrada',
      eyebrow: 'Fuenlabrada · South of Madrid',
      h1: 'Dentist for Fuenlabrada',
      accent: 'when your case needs experience',
      lead: `From Fuenlabrada it is ${c.km} km on the M-506 and A-5, about ${c.min} minutes by car to San José de Valderas. People who make the trip usually come with a case that needs experienced hands: an implant with little bone, a tricky root canal or surgery. That is what we are here for: a family clinic with more than 35 years behind it and Master’s-level training in implants, surgery, endodontics, orthodontics and aesthetics.`,
      ticketFrom: 'From Fuenlabrada town centre',
      mode: 'car',
      motif: {
        title: 'Geometric illustration of a carved octagonal fountain with ripples, inspired by the name Fuenlabrada',
        label: 'The carved fountain',
        caption: 'A carved fountain, like the one that, by tradition, gave Fuenlabrada its name.',
      },
      route: {
        title: 'From Fuenlabrada to San José de Valderas',
        body: [
          `By car, leave Fuenlabrada on the M-506 towards Móstoles, join the A-5 towards Madrid and leave it at San José de Valderas: ${c.km} km, about ${c.min} minutes without traffic.`,
          `If you prefer the metro, Line 12 (MetroSur) also links Fuenlabrada with Parque Lisboa and Puerta del Sur with no changes; from Parque Lisboa it is about ${c.a(c.pl)}-minute walk.`,
        ],
        steps: [
          ['Fuenlabrada centre', 'Leave on the M-506 towards Móstoles.'],
          ['A-5', 'Join the motorway towards Madrid.'],
          ['San José de Valderas', 'Leave the A-5 and arrive at Calle Betanzos.'],
        ],
      },
      why: {
        title: 'Complex cases,',
        accent: 'calmly explained',
        intro: 'We are used to moderately and highly complex cases, which are best solved when several specialists work together, and best lived through when someone explains every step.',
        items: [
          ['Bone regeneration', 'If there isn’t enough bone for an implant, we regenerate it with your own bone and a bone substitute.'],
          ['Master’s-trained endodontics', 'Dr Beatriz Oteo, Master’s in Endodontics (UCM), works to keep your tooth going for many years.'],
          ['Over 10 years of surgery', 'Wisdom teeth, cysts and regenerative surgery with Dr Álvaro Oteo.'],
        ],
      },
      treatments: {
        title: 'What patients from Fuenlabrada look for',
        intro: 'Implants that need something extra, teeth that can still be saved and surgery that is best done right first time: the cases we see most from the south.',
        items: [
          { key: 'implantes', text: 'Titanium implants, with a bone graft when needed, so each one sits in the right three-dimensional position.' },
          { key: 'endodoncia', text: 'When decay reaches the nerve, we clean and disinfect the whole canal and seal it with gutta-percha to keep the tooth.' },
          { key: 'cirugia', text: 'Removal of wisdom teeth, other teeth and cysts, and regenerative surgery, with more than 10 years of experience.' },
        ],
      },
      faqTitle: 'Questions from patients in Fuenlabrada',
      faqs: [
        ['How far are you from Fuenlabrada?', `${c.km} km from the centre of Fuenlabrada on the M-506 and A-5: about ${c.min} minutes by car without traffic to ${c.address}.`],
        ['Can I get there by metro?', `Yes. Line 12 (MetroSur) links Fuenlabrada with Parque Lisboa and Puerta del Sur with no changes. From Parque Lisboa it is about ${c.a(c.pl)}-minute walk to the clinic.`],
        ['I’ve been told I don’t have enough bone for an implant. Are there options?', 'Often, yes: with bone regeneration, using your own bone and a bone substitute, the implant can be placed in the right position. More on [[implantes|dental implants]].'],
        ['Which implant brand do you use?', 'We work with titanium implants from one of the best brands on the market. At your appointment we give you full details of the implant planned for your case.'],
        ['Does root canal treatment hurt?', 'It is done under local anaesthetic, and its whole purpose is to take the pain away and save the tooth. More on [[endodoncia|root canal treatment]].'],
      ],
    }),
  },
};
