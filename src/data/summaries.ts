/**
 * "In short" blocks for the treatment pages: a self-contained answer (what it
 * is, who does it in Alcorcón, with which training) plus four key facts. Search
 * engines and AI assistants (Google AI Overviews, ChatGPT, Perplexity…) quote
 * passages like these, so they must stand on their own and be accurate.
 * Only facts published by the clinic. Rendered by PageHero, right after the hero.
 */
import type { RouteKey, Lang } from '../i18n/routes';

type Summary = { answer: string; facts: string[] };

export const SUMMARIES: Partial<Record<RouteKey, Record<Lang, Summary>>> = {
  implantes: {
    es: {
      answer:
        'Un implante dental es una raíz de titanio que se coloca en el hueso para sustituir un diente perdido; sobre él se fija una corona hecha a medida. En Oteo Dental, en Alcorcón, los planifican el Dr. Álvaro Oteo (Máster en Cirugía, Periodoncia e Implantología) y la Dra. Beatriz Oteo (Máster en Implanto-prótesis), y la clínica indica un 99 % de éxito en sus implantes.',
      facts: ['Raíz de titanio con corona a medida', 'Estudio previo con escáner y radiografías', 'Injerto de hueso cuando falta soporte', 'Presupuesto detallado por escrito'],
    },
    en: {
      answer:
        'A dental implant is a titanium root placed in the jawbone to replace a missing tooth, with a custom-made crown fixed on top. At Oteo Dental in Alcorcón, implants are planned by Dr Álvaro Oteo (Master’s in Surgery, Periodontics and Implantology) and Dr Beatriz Oteo (Master’s in Implant Prosthodontics); the clinic reports a 99% implant success rate.',
      facts: ['Titanium root with a custom crown', 'Scan and X-rays before treatment', 'Bone graft when support is lacking', 'Detailed written quote'],
    },
  },
  ortodoncia: {
    es: {
      answer:
        'La ortodoncia corrige la posición de los dientes y la mordida para que funcionen bien y se vean bien. En Oteo Dental la lleva la Dra. Marta Oteo, Máster en Ortodoncia por la Universidad Complutense de Madrid y con acreditación Invisalign, con brackets metálicos, brackets estéticos o alineadores transparentes, en niños, adolescentes y adultos.',
      facts: ['Brackets metálicos, estéticos e Invisalign', 'Sin edad límite para empezar', 'Estudio con escáner, radiografías y fotos', 'La duración depende de cada caso'],
    },
    en: {
      answer:
        'Orthodontics corrects the position of the teeth and the bite so they work and look right. At Oteo Dental it is led by Dr Marta Oteo, with a Master’s in Orthodontics from the Complutense University of Madrid and Invisalign accreditation, using metal braces, ceramic braces or clear aligners for children, teenagers and adults.',
      facts: ['Metal and ceramic braces, and Invisalign', 'No upper age limit', 'Scan, X-rays and photographs first', 'Duration depends on each case'],
    },
  },
  invisalign: {
    es: {
      answer:
        'Invisalign es un sistema de ortodoncia con alineadores transparentes y removibles, hechos a medida, que mueven los dientes poco a poco siguiendo un plan digital que muestra la posición final desde el principio. En Alcorcón lo aplica en Oteo Dental la Dra. Marta Oteo, Máster en Ortodoncia por la Universidad Complutense y con acreditación Invisalign.',
      facts: ['Alineadores casi invisibles y removibles', 'Plan digital con el resultado previsto', 'Para adultos y adolescentes', 'Valoración previa sin compromiso'],
    },
    en: {
      answer:
        'Invisalign is an orthodontic system of clear, removable, custom-made aligners that move the teeth gradually following a digital plan that shows the final position from the start. In Alcorcón it is provided at Oteo Dental by Dr Marta Oteo, who holds a Master’s in Orthodontics from the Complutense University and Invisalign accreditation.',
      facts: ['Almost invisible, removable aligners', 'Digital plan of the expected result', 'For adults and teenagers', 'Assessment with no obligation'],
    },
  },
  estetica: {
    es: {
      answer:
        'La estética dental reúne los tratamientos que mejoran el color, la forma y la armonía de la sonrisa: blanqueamiento, carillas, coronas sin metal y retoques de la encía. En Oteo Dental los dirige el Dr. Álvaro Oteo, Máster en Odontología Estética y profesor de ese máster en la Universidad Complutense de Madrid.',
      facts: ['Digital Smile Design antes de empezar', 'Blanqueamiento Zoom en clínica', 'Carillas de porcelana y de composite', 'Gingivectomía y alargamiento coronario'],
    },
    en: {
      answer:
        'Cosmetic dentistry brings together the treatments that improve the colour, shape and harmony of a smile: whitening, veneers, metal-free crowns and gum contouring. At Oteo Dental they are led by Dr Álvaro Oteo, who holds a Master’s in Aesthetic Dentistry and lectures on that master’s at the Complutense University of Madrid.',
      facts: ['Digital Smile Design before starting', 'In-clinic Zoom whitening', 'Porcelain and composite veneers', 'Gingivectomy and crown lengthening'],
    },
  },
  blanqueamiento: {
    es: {
      answer:
        'El blanqueamiento dental aclara el color de los dientes con un gel que elimina las manchas y pigmentos del interior del diente. En Oteo Dental, en Alcorcón, se hace con el sistema Zoom: una sesión en la clínica de alrededor de una hora con lámpara y, si hace falta, unas noches de continuación en casa con férulas a medida.',
      facts: ['Sesión de unos 60 minutos en clínica', 'Opcional: 2–3 noches con férulas en casa', 'Indoloro y sin dañar el esmalte', 'Empastes y coronas no cambian de color'],
    },
    en: {
      answer:
        'Teeth whitening lightens the colour of the teeth with a gel that removes stains and pigments from inside the tooth. At Oteo Dental in Alcorcón it is done with the Zoom system: an in-clinic session of about an hour under a lamp and, if needed, a few nights of follow-up at home with custom trays.',
      facts: ['About 60 minutes in the clinic', 'Optional 2–3 nights with trays at home', 'Painless and does not harm the enamel', 'Fillings and crowns do not change colour'],
    },
  },
  carillas: {
    es: {
      answer:
        'Las carillas son láminas finas que se adhieren a la cara visible del diente para corregir su color, su forma o su tamaño. En Oteo Dental hacemos carillas de porcelana, elaboradas en laboratorio, y de composite, sin tallar el diente; el Dr. Álvaro Oteo, Máster en Odontología Estética, diseña antes el resultado con Digital Smile Design.',
      facts: ['Porcelana: mínimo desgaste y color estable', 'Composite: sin tallar y reversibles', 'Corrigen manchas, desgaste y separaciones', 'Diseño digital de la sonrisa previo'],
    },
    en: {
      answer:
        'Veneers are thin shells bonded to the visible surface of a tooth to correct its colour, shape or size. At Oteo Dental we make lab-crafted porcelain veneers and composite veneers that need no drilling; Dr Álvaro Oteo, who holds a Master’s in Aesthetic Dentistry, designs the result beforehand with Digital Smile Design.',
      facts: ['Porcelain: minimal drilling, stable colour', 'Composite: no drilling, reversible', 'Fix stains, wear and gaps', 'Digital smile design first'],
    },
  },
  endodoncia: {
    es: {
      answer:
        'La endodoncia limpia, desinfecta y sella el interior del diente cuando la caries o una infección llegan al nervio, para quitar el dolor y conservar el diente. En Oteo Dental la realiza la Dra. Beatriz Oteo, Máster en Endodoncia por la Universidad Complutense de Madrid. Si tienes un dolor intenso, llama al 916 11 09 14.',
      facts: ['Indicada cuando la caries llega al nervio', 'Conductos limpios y sellados con gutapercha', 'Objetivo: conservar tu diente', 'Dolor intenso: llama al 916 11 09 14'],
    },
    en: {
      answer:
        'Root canal treatment cleans, disinfects and seals the inside of a tooth when decay or infection reaches the nerve, to relieve pain and save the tooth. At Oteo Dental it is carried out by Dr Beatriz Oteo, who holds a Master’s in Endodontics from the Complutense University of Madrid. If you are in severe pain, call 916 11 09 14.',
      facts: ['Needed when decay reaches the nerve', 'Canals cleaned and sealed with gutta-percha', 'Goal: keep your own tooth', 'Severe pain: call 916 11 09 14'],
    },
  },
  periodoncia: {
    es: {
      answer:
        'La periodoncia trata las encías y el hueso que sujeta los dientes. Cuando el sarro se acumula bajo la encía se forman bolsas y aparece la periodontitis, que sin tratamiento puede aflojar los dientes. En Oteo Dental el Dr. Álvaro Oteo hace un estudio con sondaje periodontal digital y el curetaje, con una reevaluación a los 30 días.',
      facts: ['Señal de alarma: encías que sangran', 'Sondaje periodontal digital y radiografías', 'Curetaje con ultrasonidos y curetas', 'Reevaluación a los 30 días'],
    },
    en: {
      answer:
        'Periodontics treats the gums and the bone that holds the teeth. When tartar builds up below the gum line, pockets form and periodontitis develops, which can loosen teeth if left untreated. At Oteo Dental, Dr Álvaro Oteo carries out a study with digital periodontal charting and deep cleaning, with a review after 30 days.',
      facts: ['Warning sign: bleeding gums', 'Digital pocket charting and X-rays', 'Deep cleaning with ultrasound and curettes', 'Review after 30 days'],
    },
  },
  rehabilitacion: {
    es: {
      answer:
        'La rehabilitación oral devuelve la función y la estética cuando los dientes están muy dañados o faltan, con coronas, incrustaciones, puentes y prótesis. En Oteo Dental la lleva la Dra. Beatriz Oteo, Máster en Implanto-prótesis por la Universidad Complutense de Madrid, con coronas sin metal de disilicato de litio o de zirconio.',
      facts: ['Coronas sin metal: disilicato y zirconio', 'Incrustaciones que conservan diente sano', 'Prótesis fijas y removibles', 'Con implantes cuando es la mejor opción'],
    },
    en: {
      answer:
        'Oral rehabilitation restores function and looks when teeth are badly damaged or missing, using crowns, inlays, bridges and dentures. At Oteo Dental it is led by Dr Beatriz Oteo, who holds a Master’s in Implant Prosthodontics from the Complutense University of Madrid, with metal-free lithium disilicate or zirconia crowns.',
      facts: ['Metal-free disilicate and zirconia crowns', 'Inlays that keep healthy tooth', 'Fixed and removable dentures', 'Implants when they are the best option'],
    },
  },
  cirugia: {
    es: {
      answer:
        'La cirugía oral resuelve los problemas que necesitan una intervención: extracción de muelas del juicio y de dientes, quistes, injertos de encía y de hueso. En Oteo Dental la realiza el Dr. Álvaro Oteo, Máster en Cirugía, Periodoncia e Implantología por la Universidad de León; la clínica suma más de 10 años de experiencia en este campo.',
      facts: ['Muelas del juicio y extracciones', 'Injertos de encía con tejido propio', 'Injertos de hueso para implantes', 'Estudio con radiografía panorámica'],
    },
    en: {
      answer:
        'Oral surgery deals with problems that need an operation: removal of wisdom teeth and other teeth, cysts, and gum and bone grafts. At Oteo Dental it is carried out by Dr Álvaro Oteo, who holds a Master’s in Surgery, Periodontics and Implantology from the University of León; the clinic has more than 10 years of experience in this field.',
      facts: ['Wisdom teeth and extractions', 'Gum grafts with your own tissue', 'Bone grafts for implants', 'Panoramic X-ray assessment'],
    },
  },
  muelas: {
    es: {
      answer:
        'Las muelas del juicio se extraen cuando no tienen espacio, salen torcidas o causan dolor, infecciones o daños en los dientes vecinos; si no dan problemas, a veces basta con vigilarlas. En Oteo Dental, en Alcorcón, el Dr. Álvaro Oteo, Máster en Cirugía por la Universidad de León, valora cada caso con una radiografía panorámica.',
      facts: ['Señales: dolor al fondo y encía inflamada', 'Diagnóstico con radiografía panorámica', 'No siempre hay que quitarlas', 'Extracción en la propia clínica'],
    },
    en: {
      answer:
        'Wisdom teeth are removed when they have no room, come through crooked or cause pain, infection or damage to the teeth next to them; if they cause no trouble, monitoring them is sometimes enough. At Oteo Dental in Alcorcón, Dr Álvaro Oteo, who holds a Master’s in Surgery from the University of León, assesses each case with a panoramic X-ray.',
      facts: ['Signs: pain at the back, swollen gum', 'Panoramic X-ray diagnosis', 'They do not always need to come out', 'Removal at the clinic'],
    },
  },
  urgencias: {
    es: {
      answer:
        'Oteo Dental atiende urgencias dentales en Alcorcón dentro de su horario (lunes a jueves de 10:00 a 20:30 y viernes de 10:00 a 18:30): dolor de muelas, un diente roto, un flemón o un diente que se sale. Llama al 916 11 09 14. No hay servicio 24 horas: fuera de horario, ante un problema grave, acude a urgencias hospitalarias o llama al 112.',
      facts: ['Llama al 916 11 09 14 en horario de clínica', 'Diente que se sale: en leche y ven rápido', 'Hinchazón que dificulta respirar: 112', 'Sábados y domingos, cerrado'],
    },
    en: {
      answer:
        'Oteo Dental sees dental emergencies in Alcorcón during opening hours (Monday to Thursday 10:00–20:30 and Friday 10:00–18:30): toothache, a broken tooth, an abscess or a knocked-out tooth. Call 916 11 09 14. There is no 24-hour service: outside opening hours, for anything serious, go to a hospital emergency department or call 112.',
      facts: ['Call 916 11 09 14 during opening hours', 'Knocked-out tooth: keep it in milk, come fast', 'Swelling that affects breathing: call 112', 'Closed on Saturdays and Sundays'],
    },
  },
  odontopediatria: {
    es: {
      answer:
        'La odontopediatría es la odontología para bebés, niños y adolescentes: prevención, educación en higiene, tratamiento de la caries infantil y control del crecimiento de la mordida. En Oteo Dental, en Alcorcón, atendemos primeras visitas desde bebé, y la Dra. Marta Oteo, ortodoncista, valora la ortodoncia infantil cuando hace falta.',
      facts: ['Primera visita desde bebé (0–3 años)', 'Prevención y técnica de cepillado', 'Tratamiento de la caries infantil', 'Detección temprana de la mordida'],
    },
    en: {
      answer:
        'Children’s dentistry is dentistry for babies, children and teenagers: prevention, hygiene education, treatment of tooth decay and monitoring of how the bite develops. At Oteo Dental in Alcorcón we see children from babyhood, and Dr Marta Oteo, our orthodontist, assesses children’s orthodontics when needed.',
      facts: ['First visit from babyhood (0–3)', 'Prevention and brushing technique', 'Treatment of tooth decay', 'Early detection of bite problems'],
    },
  },
  limpieza: {
    es: {
      answer:
        'Una limpieza dental profesional elimina el sarro que el cepillo ya no puede quitar y pule los dientes para que la superficie quede lisa. En Oteo Dental, en Alcorcón, se hace con ultrasonidos y una pasta suavemente abrasiva, sin anestesia y sin dolor, porque solo se limpia la parte del diente que queda por encima de la encía.',
      facts: ['Sin anestesia y sin dolor', 'Ultrasonidos y pulido', 'Quita manchas de la superficie', 'Frecuencia según cada boca'],
    },
    en: {
      answer:
        'A professional dental cleaning removes the tartar a toothbrush can no longer shift and polishes the teeth so the surface stays smooth. At Oteo Dental in Alcorcón it is done with ultrasound and a gently abrasive paste, with no anaesthetic and no pain, because only the part of the tooth above the gum is cleaned.',
      facts: ['No anaesthetic, no pain', 'Ultrasound and polishing', 'Removes surface stains', 'As often as your mouth needs'],
    },
  },
  protesis: {
    es: {
      answer:
        'Una prótesis dental sustituye los dientes que faltan: puede ser completa (dentadura) o parcial, removible o fija sobre implantes. En Oteo Dental, en Alcorcón, las planifica la Dra. Beatriz Oteo, Máster en Implanto-prótesis por la Universidad Complutense de Madrid, y se fabrican a medida en el laboratorio.',
      facts: ['Completas o parciales', 'Removibles o fijas sobre implantes', 'Hechas a medida en laboratorio', 'Pruebas y ajustes incluidos en el proceso'],
    },
    en: {
      answer:
        'A dental prosthesis replaces missing teeth: it can be full (a denture) or partial, removable or fixed on implants. At Oteo Dental in Alcorcón they are planned by Dr Beatriz Oteo, who holds a Master’s in Implant Prosthodontics from the Complutense University of Madrid, and made to measure in the laboratory.',
      facts: ['Full or partial', 'Removable or fixed on implants', 'Custom-made in a laboratory', 'Try-ins and adjustments along the way'],
    },
  },
  ortodonciaInfantil: {
    es: {
      answer:
        'La ortodoncia infantil vigila el crecimiento de los maxilares y la salida de los dientes para corregir a tiempo los problemas de mordida. En Oteo Dental, en Alcorcón, la valoración la hace la Dra. Marta Oteo, Máster en Ortodoncia por la Universidad Complutense de Madrid; se suele recomendar una primera revisión hacia los 6 o 7 años.',
      facts: ['Primera valoración hacia los 6–7 años', 'Prevención de maloclusiones', 'Brackets, la técnica más usada en niños', 'Presupuesto detallado por escrito'],
    },
    en: {
      answer:
        'Children’s orthodontics follows how the jaws grow and the teeth come through, to correct bite problems in time. At Oteo Dental in Alcorcón the assessment is done by Dr Marta Oteo, who holds a Master’s in Orthodontics from the Complutense University of Madrid; a first check is usually recommended around the age of 6 or 7.',
      facts: ['First assessment around age 6–7', 'Prevention of bite problems', 'Braces, the most common technique in children', 'Detailed written quote'],
    },
  },
  ferula: {
    es: {
      answer:
        'Una férula de descarga es una pieza de resina rígida, hecha a la medida de tu boca, que se coloca para dormir y protege los dientes del desgaste cuando los aprietas o rechinas (bruxismo). No cura el bruxismo, pero reparte la fuerza de la mordida. En Oteo Dental, en Alcorcón, la valoramos, la ajustamos y la revisamos periódicamente.',
      facts: ['Hecha a medida en resina rígida', 'Se usa para dormir', 'Protege dientes, coronas e implantes', 'Revisiones y ajustes'],
    },
    en: {
      answer:
        'A night guard is a piece of hard resin, made to fit your mouth, that you wear while sleeping to protect your teeth from wear when you clench or grind them (bruxism). It does not cure bruxism, but it spreads the force of your bite. At Oteo Dental in Alcorcón we assess, fit and check it regularly.',
      facts: ['Custom-made in hard resin', 'Worn while sleeping', 'Protects teeth, crowns and implants', 'Check-ups and adjustments'],
    },
  },
};
