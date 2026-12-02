/**
 * Before-and-after cases treated at Oteo Dental (photos and stories published
 * by the clinic on oteodental.com, rewritten for this site). Used by the
 * "Casos de éxito" page and the home showcase.
 *
 * Every photo lives in /public/img/casos as `<name>.jpg` + `<name>.webp`
 * (1400×928) and `<name>-720.webp`.
 */
import type { Lang, TreatmentKey } from '../i18n/routes';

type Localized<T = string> = Record<Lang, T>;

export type CaseImage = {
  /** JPG fallback. */
  src: string;
  /** WebP candidates for `srcset` (pass to `Picture` as `webp`). */
  webp: { src: string; w: number }[];
  width: number;
  height: number;
  alt: Localized;
};

export type CaseComparison = {
  /** Tab label when a case has several comparisons ("Paciente 1", "Sonrisa"…). */
  label: Localized;
  /** `closeup` = retracted close-up of the teeth; `smile` = lips and smile. */
  view: 'closeup' | 'smile';
  before: CaseImage;
  after: CaseImage;
  /**
   * Same framing before and after, so a sliding comparison makes sense.
   * When false, show both photos side by side instead.
   */
  aligned: boolean;
};

export type SmileCase = {
  /** Stable id, also the anchor on the cases page (#id). */
  id: string;
  /** Main treatment page this case belongs to (filters and links). */
  treatment: TreatmentKey;
  /** Other treatment pages worth linking to. */
  also?: TreatmentKey[];
  title: Localized;
  /** Two or three short tags (technique, material, number of patients…). */
  tags: Localized<string[]>;
  /** One sentence, for cards and the home showcase. */
  summary: Localized;
  /** The case, in a few short paragraphs. */
  story: Localized<string[]>;
  /** Three key points of the case. */
  keys: Localized<string[]>;
  comparisons: CaseComparison[];
  /** Extra photos of the result. */
  extras?: { image: CaseImage; label: Localized }[];
};

const W = 1400;
const H = 928;

const photo = (name: string, alt: Localized): CaseImage => ({
  src: `/img/casos/${name}.jpg`,
  webp: [
    { src: `/img/casos/${name}-720.webp`, w: 720 },
    { src: `/img/casos/${name}.webp`, w: W },
  ],
  width: W,
  height: H,
  alt,
});

const CLINIC_ES = 'Oteo Dental, Alcorcón';
const CLINIC_EN = 'Oteo Dental, Alcorcón';

export const CASES: SmileCase[] = [
  {
    id: 'blanqueamiento-dental',
    treatment: 'estetica',
    title: { es: 'Blanqueamiento dental Zoom', en: 'Zoom teeth whitening' },
    tags: {
      es: ['Sistema Zoom', 'Dos pacientes', 'Sin dañar el esmalte'],
      en: ['Zoom system', 'Two patients', 'Kind to enamel'],
    },
    summary: {
      es: 'Dos pacientes y el mismo método: gel blanqueador activado con la lámpara Zoom para una sonrisa más blanca y luminosa.',
      en: 'Two patients, one method: whitening gel activated by the Zoom lamp for a brighter, whiter smile.',
    },
    story: {
      es: [
        'Lo más importante de un blanqueamiento es saber con exactitud de dónde partimos y hasta dónde podemos llegar. Por eso, antes de empezar, fotografiamos los dientes de cada paciente: así comparamos el resultado con imágenes, no con impresiones.',
        'En los dos casos utilizamos el sistema Zoom: aplicamos el gel blanqueador durante unos 45 minutos mientras una lámpara de diodos lo activa y potencia su efecto. El cambio se consigue en muy poco tiempo y sin dañar el esmalte, porque el gel no contiene sustancias erosivas.',
      ],
      en: [
        'The key to any whitening treatment is knowing exactly where we are starting from and how far we can realistically go. That is why we photograph each patient’s teeth before we begin, so the result is judged on images rather than impressions.',
        'In both cases we used the Zoom system: the whitening gel is applied for around 45 minutes while a diode lamp activates it and boosts its effect. The change happens remarkably quickly and does not harm the enamel, as the gel contains no erosive agents.',
      ],
    },
    keys: {
      es: ['Fotografías previas para medir el cambio', 'Gel activado con lámpara de diodos, unos 45 minutos', 'Si hace falta, se completa en casa con férulas a medida'],
      en: ['Photographs beforehand to measure the change', 'Gel activated by a diode lamp for about 45 minutes', 'If needed, finished at home with custom-made trays'],
    },
    comparisons: [
      {
        label: { es: 'Paciente 1', en: 'Patient 1' },
        view: 'smile',
        aligned: true,
        before: photo('blanqueamiento-1-antes', {
          es: `Sonrisa con dientes amarillentos antes del blanqueamiento dental Zoom (paciente 1), ${CLINIC_ES}`,
          en: `Smile with yellowish teeth before Zoom whitening (patient 1), ${CLINIC_EN}`,
        }),
        after: photo('blanqueamiento-1-despues', {
          es: 'La misma sonrisa, más blanca y luminosa, después del blanqueamiento dental Zoom (paciente 1)',
          en: 'The same smile, whiter and brighter, after Zoom whitening (patient 1)',
        }),
      },
      {
        label: { es: 'Paciente 2', en: 'Patient 2' },
        view: 'smile',
        aligned: true,
        before: photo('blanqueamiento-2-antes', {
          es: `Dientes con tono amarillento antes del blanqueamiento dental Zoom (paciente 2), ${CLINIC_ES}`,
          en: `Yellow-toned teeth before Zoom whitening (patient 2), ${CLINIC_EN}`,
        }),
        after: photo('blanqueamiento-2-despues', {
          es: 'Dientes más claros y uniformes después del blanqueamiento dental Zoom (paciente 2)',
          en: 'Lighter, more even teeth after Zoom whitening (patient 2)',
        }),
      },
    ],
  },
  {
    id: 'carillas-de-composite',
    treatment: 'estetica',
    title: { es: 'Carillas de composite', en: 'Composite veneers' },
    tags: {
      es: ['Diseño previo de la sonrisa', 'Sin desgastar el diente', 'Composite'],
      en: ['Smile designed first', 'No drilling of the tooth', 'Composite'],
    },
    summary: {
      es: 'Bordes rotos y un incisivo lateral más pequeño: diseñamos la sonrisa y la reconstruimos con composite, sin desgastar el diente.',
      en: 'Chipped edges and one undersized lateral incisor: we designed the smile and rebuilt it in composite, without drilling the tooth.',
    },
    story: {
      es: [
        'La paciente vino a la clínica porque se le habían roto los bordes de los dientes delanteros y, además, notaba que uno de los incisivos laterales era más pequeño que el otro.',
        'Primero diseñamos su nueva sonrisa y, con ese plan, hicimos el tratamiento: dos reconstrucciones de los bordes incisales y una carilla de composite en el incisivo lateral para igualarlo con su pareja.',
        'El composite es un material muy estético y tiene una gran ventaja: no hay que desgastar el diente. A cambio, las carillas de composite necesitan un mantenimiento cada cierto tiempo.',
      ],
      en: [
        'Our patient came to see us because she had chipped the edges of her front teeth, and she had also noticed that one of her lateral incisors was smaller than the other.',
        'We began by designing her new smile and then carried out the plan: two repairs to the biting edges and a composite veneer on the lateral incisor to match it to its neighbour.',
        'Composite is a highly aesthetic material with one big advantage: the tooth does not need to be filed down. In return, composite veneers need occasional maintenance.',
      ],
    },
    keys: {
      es: ['Sonrisa diseñada antes de empezar', 'Dos bordes incisales reconstruidos', 'Carilla de composite en el lateral'],
      en: ['Smile designed before starting', 'Two biting edges rebuilt', 'Composite veneer on the lateral incisor'],
    },
    comparisons: [
      {
        label: { es: 'Antes y después', en: 'Before and after' },
        view: 'closeup',
        aligned: false,
        before: photo('carillas-composite-antes', {
          es: `Primer plano de incisivos con los bordes rotos y un lateral pequeño antes de las carillas de composite, ${CLINIC_ES}`,
          en: `Close-up of front teeth with chipped edges and a small lateral incisor before composite veneers, ${CLINIC_EN}`,
        }),
        after: photo('carillas-composite-despues', {
          es: 'Sonrisa con los bordes reconstruidos y el lateral igualado tras las carillas de composite',
          en: 'Smile with rebuilt edges and a matched lateral incisor after composite veneers',
        }),
      },
    ],
    extras: [
      {
        label: { es: 'De frente', en: 'Front view' },
        image: photo('carillas-composite-sonrisa-1', {
          es: 'Sonrisa de frente tras el tratamiento con carillas de composite en Oteo Dental',
          en: 'Front view of the smile after composite veneers at Oteo Dental',
        }),
      },
      {
        label: { es: 'De perfil', en: 'Side view' },
        image: photo('carillas-composite-sonrisa-2', {
          es: 'Sonrisa de perfil tras el tratamiento con carillas de composite',
          en: 'Side view of the smile after composite veneers',
        }),
      },
    ],
  },
  {
    id: 'carillas-de-porcelana',
    treatment: 'estetica',
    title: { es: 'Carillas de porcelana', en: 'Porcelain veneers' },
    tags: {
      es: ['Manchas y tinciones', 'Dientes separados', 'Laboratorio de primer nivel'],
      en: ['Stains and discolouration', 'Gaps between teeth', 'Top-tier laboratory'],
    },
    summary: {
      es: 'Manchas, tinciones y dientes separados, resueltos a la vez y en muy poco tiempo con carillas de porcelana.',
      en: 'Stains, discolouration and gaps, all corrected at once and in very little time with porcelain veneers.',
    },
    story: {
      es: [
        'La paciente tenía numerosas manchas y tinciones en los dientes y, además, quería corregir su posición, porque estaban separados.',
        'Para ella, la opción más rápida y estética eran las carillas de porcelana: láminas muy finas que se adhieren a la cara visible del diente. Con ellas corregimos todos los problemas de una sola vez y en muy poco tiempo.',
        'Las carillas se elaboran en laboratorio y están pensadas para durar muchos años, así que trabajamos con un laboratorio de primer nivel. Nuestro objetivo es que nadie note que las llevas.',
      ],
      en: [
        'Our patient had a number of stains and areas of discolouration on her teeth, and she also wanted to close the gaps between them.',
        'For her, porcelain veneers were the quickest and most aesthetic option: very thin shells bonded to the visible surface of the tooth. They allowed us to correct everything in one go, in very little time.',
        'Veneers are handcrafted in a laboratory and are made to last for many years, which is why we work with a top-tier lab. Our aim is that nobody can tell you are wearing them.',
      ],
    },
    keys: {
      es: ['Manchas y tinciones, eliminadas', 'Espacios entre dientes cerrados', 'Resultado natural, sin que se note'],
      en: ['Stains and discolouration gone', 'Gaps between teeth closed', 'A natural result nobody notices'],
    },
    comparisons: [
      {
        label: { es: 'Detalle', en: 'Close-up' },
        view: 'closeup',
        aligned: true,
        before: photo('carillas-porcelana-antes', {
          es: `Incisivos con manchas, tinciones y espacios antes de las carillas de porcelana, ${CLINIC_ES}`,
          en: `Front teeth with stains, discolouration and gaps before porcelain veneers, ${CLINIC_EN}`,
        }),
        after: photo('carillas-porcelana-despues', {
          es: 'Incisivos uniformes y sin espacios después de las carillas de porcelana',
          en: 'Even front teeth with no gaps after porcelain veneers',
        }),
      },
      {
        label: { es: 'Sonrisa', en: 'Smile' },
        view: 'smile',
        aligned: true,
        before: photo('carillas-porcelana-sonrisa-antes', {
          es: 'Sonrisa con dientes manchados y separados antes de las carillas de porcelana',
          en: 'Smile with stained, gapped teeth before porcelain veneers',
        }),
        after: photo('carillas-porcelana-sonrisa-despues', {
          es: 'Sonrisa natural y armoniosa después de las carillas de porcelana en Oteo Dental',
          en: 'A natural, balanced smile after porcelain veneers at Oteo Dental',
        }),
      },
    ],
  },
  {
    id: 'coronas-de-disilicato',
    treatment: 'rehabilitacion',
    also: ['estetica'],
    title: { es: 'Coronas de disilicato de litio', en: 'Lithium disilicate crowns' },
    tags: {
      es: ['Sin metal', 'Alta resistencia', 'Integración con la encía'],
      en: ['Metal-free', 'Highly resistant', 'Blends with the gum'],
    },
    summary: {
      es: 'Coronas sin metal, resistentes y tan naturales que nadie distingue que son fundas.',
      en: 'Metal-free crowns, strong and so natural that nobody can tell they are crowns.',
    },
    story: {
      es: [
        'El disilicato de litio es una cerámica muy resistente que no lleva metal. Por eso nunca aparece esa línea oscura junto a la encía que delata a las coronas antiguas.',
        'Además, se integra muy bien con la encía. El resultado es una sonrisa bonita y duradera en la que nadie es capaz de distinguir si llevas fundas, porque parecen dientes naturales.',
      ],
      en: [
        'Lithium disilicate is a very strong ceramic that contains no metal, so you never get the dark line along the gum that gives older crowns away.',
        'It also sits beautifully against the gum. The result is an attractive, long-lasting smile in which nobody can tell you are wearing crowns, because they look like natural teeth.',
      ],
    },
    keys: {
      es: ['Cerámica sin metal: sin bordes oscuros', 'Encía bien integrada', 'Aspecto de diente natural'],
      en: ['Metal-free ceramic: no dark margins', 'Healthy, well-integrated gums', 'The look of a natural tooth'],
    },
    comparisons: [
      {
        label: { es: 'Detalle', en: 'Close-up' },
        view: 'closeup',
        aligned: true,
        before: photo('coronas-disilicato-antes', {
          es: `Incisivos centrales oscurecidos y con espacios antes de las coronas de disilicato de litio, ${CLINIC_ES}`,
          en: `Darkened central incisors with gaps before lithium disilicate crowns, ${CLINIC_EN}`,
        }),
        after: photo('coronas-disilicato-despues', {
          es: 'Coronas de disilicato de litio integradas con la encía, con aspecto de diente natural',
          en: 'Lithium disilicate crowns blending with the gum, looking like natural teeth',
        }),
      },
      {
        label: { es: 'Sonrisa', en: 'Smile' },
        view: 'smile',
        aligned: true,
        before: photo('coronas-disilicato-sonrisa-antes', {
          es: 'Sonrisa con dientes oscurecidos antes de las coronas de disilicato',
          en: 'Smile with darkened teeth before lithium disilicate crowns',
        }),
        after: photo('coronas-disilicato-sonrisa-despues', {
          es: 'Sonrisa luminosa después de las coronas de disilicato en Oteo Dental',
          en: 'A bright smile after lithium disilicate crowns at Oteo Dental',
        }),
      },
    ],
  },
  {
    id: 'injerto-de-encia',
    treatment: 'periodoncia',
    also: ['cirugia'],
    title: { es: 'Injerto de encía', en: 'Gum graft' },
    tags: {
      es: ['Recesión de encía', 'Tejido de la propia paciente', 'Sin rechazo'],
      en: ['Gum recession', 'The patient’s own tissue', 'No rejection'],
    },
    summary: {
      es: 'Una encía retraída en un incisivo central, cubierta de nuevo con tejido de la propia paciente.',
      en: 'Receding gum on a central incisor, covered again with the patient’s own tissue.',
    },
    story: {
      es: [
        'La paciente acudió a la clínica porque la encía se le había retraído en uno de los incisivos centrales y no le gustaba cómo se veía.',
        'Hicimos un injerto de tejido conectivo: tomamos una pequeña porción de encía de la propia paciente, normalmente del lateral del paladar, y la colocamos sobre la zona de la recesión.',
        'Es un tratamiento sencillo y muy predecible, y no hay rechazo porque el injerto procede de la propia paciente.',
      ],
      en: [
        'Our patient came to us because the gum had receded on one of her central incisors and she did not like how it looked.',
        'We performed a connective tissue graft: a small piece of gum is taken from the patient herself, usually from the side of the palate, and placed over the area of recession.',
        'It is a simple and very predictable procedure, and there is no rejection because the graft comes from the patient’s own body.',
      ],
    },
    keys: {
      es: ['Tejido conectivo de la propia paciente', 'Encía recuperada en el incisivo', 'Sin riesgo de rechazo'],
      en: ['Connective tissue from the patient herself', 'Gum restored on the incisor', 'No risk of rejection'],
    },
    comparisons: [
      {
        label: { es: 'Detalle', en: 'Close-up' },
        view: 'closeup',
        aligned: true,
        before: photo('injerto-encia-antes', {
          es: `Recesión de encía en un incisivo central antes del injerto de encía, ${CLINIC_ES}`,
          en: `Gum recession on a central incisor before a gum graft, ${CLINIC_EN}`,
        }),
        after: photo('injerto-encia-despues', {
          es: 'Encía recuperada y nivelada en el incisivo central después del injerto de tejido conectivo',
          en: 'Restored, even gum line on the central incisor after a connective tissue graft',
        }),
      },
      {
        label: { es: 'Sonrisa', en: 'Smile' },
        view: 'smile',
        aligned: true,
        before: photo('injerto-encia-sonrisa-antes', {
          es: 'Sonrisa con la encía retraída en un incisivo antes del injerto',
          en: 'Smile with a receded gum on one incisor before the graft',
        }),
        after: photo('injerto-encia-sonrisa-despues', {
          es: 'Sonrisa con la encía armonizada después del injerto de encía en Oteo Dental',
          en: 'Smile with a balanced gum line after the gum graft at Oteo Dental',
        }),
      },
    ],
  },
  {
    id: 'reconstruccion-dental',
    treatment: 'estetica',
    title: { es: 'Reconstrucción de un diente fracturado', en: 'Rebuilding a fractured tooth' },
    tags: {
      es: ['Traumatismo', 'Prueba de vitalidad', 'Estratificación por capas'],
      en: ['Dental trauma', 'Vitality testing', 'Layered composite'],
    },
    summary: {
      es: 'Un incisivo roto por un golpe, reconstruido capa a capa hasta que la fractura no se nota en absoluto.',
      en: 'An incisor broken in an accident, rebuilt layer by layer until the fracture cannot be seen at all.',
    },
    story: {
      es: [
        'El paciente llegó a la consulta tras un traumatismo que le había fracturado un diente delantero. Lo primero fue hacer las pruebas necesarias para comprobar la vitalidad del diente, es decir, que seguía vivo.',
        'Después lo reconstruimos con una técnica de estratificación: añadimos capas de distintos colores, una a una, imitando todas las capas y matices internos que tiene un diente natural.',
        'Así la reconstrucción se integra por completo y no se nota en absoluto que el diente se había roto.',
      ],
      en: [
        'Our patient came in after an accident that had fractured one of his front teeth. The first step was to run the necessary tests to check the tooth’s vitality, in other words, that it was still alive.',
        'We then rebuilt it using a layering technique, adding layers of different shades one by one to recreate the internal layers and colours of a natural tooth.',
        'That way the restoration blends in completely, and there is no sign at all that the tooth was ever broken.',
      ],
    },
    keys: {
      es: ['Prueba de vitalidad antes de reconstruir', 'Capas y colores que imitan al diente', 'Fractura imperceptible'],
      en: ['Vitality test before rebuilding', 'Layers and shades that mimic the tooth', 'An invisible repair'],
    },
    comparisons: [
      {
        label: { es: 'Detalle', en: 'Close-up' },
        view: 'closeup',
        aligned: true,
        before: photo('reconstruccion-antes', {
          es: `Incisivo central fracturado tras un traumatismo antes de la reconstrucción dental, ${CLINIC_ES}`,
          en: `Central incisor fractured in an accident before the restoration, ${CLINIC_EN}`,
        }),
        after: photo('reconstruccion-despues', {
          es: 'El mismo incisivo reconstruido con composite por capas, sin rastro de la fractura',
          en: 'The same incisor rebuilt in layered composite, with no trace of the fracture',
        }),
      },
    ],
    extras: [
      {
        label: { es: 'Resultado en la sonrisa', en: 'The result in his smile' },
        image: photo('reconstruccion-sonrisa', {
          es: 'Sonrisa del paciente tras la reconstrucción del incisivo fracturado en Oteo Dental',
          en: 'The patient’s smile after his fractured incisor was rebuilt at Oteo Dental',
        }),
      },
    ],
  },
];

export const caseById = (id: string) => CASES.find((c) => c.id === id);

/** Cases for a given treatment (main treatment first, then cases that also relate to it). */
export const casesFor = (treatment: TreatmentKey) => [
  ...CASES.filter((c) => c.treatment === treatment),
  ...CASES.filter((c) => c.treatment !== treatment && c.also?.includes(treatment)),
];
