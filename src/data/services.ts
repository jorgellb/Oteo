/**
 * Service landing pages rendered by templates/ServicePage.astro: dental
 * cleaning, dentures, children's orthodontics and the bruxism night guard.
 * Facts come from the clinic's own website (cleaning with ultrasound and
 * polishing, removable/fixed prostheses, children's orthodontic assessment);
 * the rest is general dental information, kept conservative.
 */
import type { RouteKey, TreatmentKey, Lang } from '../i18n/routes';
import type { DoctorId } from './team';

type Item = { title: string; desc: string };
type LinkedItem = Item & { href?: RouteKey; linkLabel?: string };

export type ServiceCopy = {
  meta: { title: string; description: string; ogAlt: string };
  hero: { badge: string; title: string; accent: string; subtitle: string; highlights: string[] };
  intro: { eyebrow: string; title: string; accent: string; paragraphs: string[]; photoAlt: string; photoCaption: string };
  signs: { eyebrow: string; title: string; accent: string; desc: string; items: Item[] };
  options: { eyebrow: string; title: string; accent: string; desc: string; items: LinkedItem[] };
  steps: { eyebrow: string; title: string; accent: string; desc: string; items: Item[] };
  tips: { eyebrow: string; title: string; items: string[] };
  faq: { title: string; accent: string; items: { q: string; a: string }[] };
  schema: { name: string; alt: string[]; body: string; how: string; follow: string };
};

export type ServiceKey = 'limpieza' | 'protesis' | 'ortodonciaInfantil' | 'ferula';

export type Service = {
  parent: TreatmentKey;
  specialist: DoctorId;
  /** Photo for the intro; without one the page shows its own illustration. */
  photo?: { src: string; webp: { src: string; w: number }[]; width: number; height: number };
  /** Guides that answer related questions (shown only once published). */
  guides: RouteKey[];
  /** Other pages worth reading next (besides the parent speciality). */
  more: RouteKey[];
  copy: Record<Lang, ServiceCopy>;
};

/** Photo in /img/tratamientos/ (JPG + WebP, and a 640 px WebP when the original is larger). */
const img = (name: string, width: number, height: number) => ({
  src: `/img/tratamientos/${name}.jpg`,
  webp: [...(width > 700 ? [{ src: `/img/tratamientos/${name}-640.webp`, w: 640 }] : []), { src: `/img/tratamientos/${name}.webp`, w: width }],
  width,
  height,
});

export const SERVICES: Record<ServiceKey, Service> = {
  limpieza: {
    parent: 'periodoncia',
    specialist: 'alvaro',
    photo: img('limpieza-dental', 1280, 853),
    guides: ['gEncias'],
    more: ['periodoncia', 'blanqueamiento', 'odontopediatria'],
    copy: {
      es: {
        meta: {
          title: 'Limpieza dental en Alcorcón, sin dolor | Oteo Dental',
          description:
            'Limpieza dental profesional en Alcorcón: quitamos el sarro con ultrasonidos y pulimos los dientes, sin anestesia y sin dolor. Pide cita en Oteo Dental.',
          ogAlt: 'Limpieza dental profesional en Oteo Dental, Alcorcón',
        },
        hero: {
          badge: 'Higiene dental profesional',
          title: 'Limpieza dental',
          accent: 'en Alcorcón',
          subtitle:
            'Quitamos el sarro que el cepillo ya no puede eliminar y pulimos tus dientes para que la superficie quede lisa. Sin anestesia y sin dolor, en San José de Valderas.',
          highlights: ['Sin anestesia y sin dolor', 'Ultrasonidos y pulido', 'Frecuencia según tu boca'],
        },
        intro: {
          eyebrow: 'Placa y sarro',
          title: 'Lo que el cepillo',
          accent: 'no alcanza',
          paragraphs: [
            'La suciedad de los dientes es una acumulación de bacterias, saliva y restos de comida: la <strong>placa dental</strong>. El cepillo la elimina con facilidad, pero en las zonas a las que cuesta llegar se queda, se mineraliza y se convierte en <strong>sarro</strong>.',
            'El sarro ya no sale con el cepillo y es rugoso, así que retiene todavía más placa. Irrita la encía, que se inflama y sangra: es la gingivitis. Una limpieza profesional lo elimina y deja la superficie del diente lisa.',
          ],
          photoAlt: 'Revisión con espejo dental durante una limpieza dental en Oteo Dental, Alcorcón',
          photoCaption: 'Sin anestesia: limpiamos por encima de la encía.',
        },
        signs: {
          eyebrow: 'Cuándo hacerla',
          title: '¿Necesitas',
          accent: 'una limpieza?',
          desc: 'Estas señales indican que hay sarro o que la encía está inflamada:',
          items: [
            { title: 'Te sangran las encías', desc: 'Al cepillarte o al usar la seda dental. No es normal: suele ser el primer aviso de la gingivitis.' },
            { title: 'Ves sarro', desc: 'Una línea amarillenta o marrón junto a la encía, sobre todo por detrás de los dientes de abajo.' },
            { title: 'Mal aliento o mal sabor', desc: 'Lo producen las bacterias que se acumulan en el sarro y junto a la encía.' },
            { title: 'Manchas de café, té o tabaco', desc: 'La limpieza retira las manchas de la superficie; el color propio del diente solo cambia con un blanqueamiento.' },
          ],
        },
        options: {
          eyebrow: 'Limpieza o curetaje',
          title: '¿Qué limpieza',
          accent: 'necesitas?',
          desc: 'No todas las limpiezas son iguales: depende de dónde esté el sarro.',
          items: [
            { title: 'Limpieza dental', desc: 'Elimina el sarro y las manchas que hay por encima de la encía. Es la que necesitan la mayoría de las bocas sanas o con gingivitis.' },
            {
              title: 'Curetaje (limpieza profunda)',
              desc: 'Cuando el sarro ha bajado por debajo de la encía y se han formado bolsas, se limpia la raíz con ultrasonidos y curetas. Es el tratamiento de la periodontitis.',
              href: 'periodoncia',
              linkLabel: 'Periodoncia',
            },
            {
              title: 'Mantenimiento periodontal',
              desc: 'Después de tratar una periodontitis, limpiezas periódicas con la frecuencia que fijamos según cómo responda tu encía.',
              href: 'periodoncia',
              linkLabel: 'Periodoncia',
            },
          ],
        },
        steps: {
          eyebrow: 'Paso a paso',
          title: 'Así es',
          accent: 'tu limpieza',
          desc: 'Sin anestesia: solo limpiamos la parte del diente que queda por encima de la encía.',
          items: [
            { title: 'Revisión', desc: 'Miramos tus dientes y tus encías para ver dónde se acumula el sarro y si hay algo más que tratar.' },
            { title: 'Ultrasonidos', desc: 'Hacen vibrar el sarro, lo descomponen y lo despegan del diente.' },
            { title: 'Pulido', desc: 'Una pasta suavemente abrasiva alisa las irregularidades para que al sarro le cueste volver.' },
            { title: 'Consejos', desc: 'Te indicamos en qué zonas insistir y cómo limpiar entre los dientes.' },
          ],
        },
        tips: {
          eyebrow: 'En casa',
          title: 'Para que el sarro tarde en volver',
          items: [
            'Cepíllate al menos dos veces al día, con pasta con flúor.',
            'Limpia entre los dientes con seda dental o cepillos interdentales una vez al día.',
            'Si una zona sangra, no dejes de cepillarla: con buena higiene la encía se recupera.',
            'Vuelve a la revisión con la frecuencia que te indiquemos.',
          ],
        },
        faq: {
          title: 'Preguntas frecuentes',
          accent: 'sobre la limpieza dental',
          items: [
            {
              q: '¿Duele una limpieza dental?',
              a: 'No. No necesita anestesia, porque solo se limpia la superficie del diente que está por encima de la encía. Si en alguna zona notas sensibilidad, podemos anestesiarla a petición tuya.',
            },
            {
              q: '¿Cada cuánto debo hacerme una limpieza?',
              a: 'Depende de cada boca. A la mayoría le basta con una revisión e higiene al año; si acumulas sarro con facilidad, fumas o has tenido periodontitis, te recomendaremos hacerla con más frecuencia.',
            },
            {
              q: '¿La limpieza desgasta el esmalte?',
              a: 'No. Los ultrasonidos actúan sobre el sarro, no sobre el esmalte, y el pulido usa una pasta suavemente abrasiva que solo alisa la superficie.',
            },
            {
              q: '¿Una limpieza blanquea los dientes?',
              a: 'Quita las manchas de la superficie (café, té, tabaco), así que los dientes suelen verse más limpios y luminosos, pero no cambia su color natural. Para aclarar el tono está el blanqueamiento dental.',
            },
            {
              q: '¿Me puedo hacer una limpieza si estoy embarazada?',
              a: 'Sí, y es recomendable: durante el embarazo los cambios hormonales hacen que la encía se inflame y sangre con más facilidad. Avísanos de que estás embarazada cuando pidas cita.',
            },
            {
              q: '¿Es normal que sangren las encías después de la limpieza?',
              a: 'Si estaban inflamadas, es normal que sangren un poco durante la limpieza y el día siguiente. Con buena higiene deberían dejar de sangrar en pocos días; si no es así, revisamos si hay periodontitis.',
            },
          ],
        },
        schema: {
          name: 'Limpieza dental profesional',
          alt: ['Limpieza dental', 'Higiene dental profesional', 'Tartrectomía'],
          body: 'Dientes y encías',
          how: 'Eliminación del sarro por encima de la encía con ultrasonidos y pulido de la superficie dental con una pasta suavemente abrasiva, sin anestesia.',
          follow: 'Revisión e higiene periódicas, con la frecuencia que necesite cada boca.',
        },
      },
      en: {
        meta: {
          title: 'Dental cleaning in Alcorcón, pain-free | Oteo Dental',
          description:
            'Professional dental cleaning in Alcorcón, Madrid: we remove tartar with ultrasound and polish your teeth, with no anaesthetic and no pain. Book at Oteo Dental.',
          ogAlt: 'Professional dental cleaning at Oteo Dental, Alcorcón',
        },
        hero: {
          badge: 'Professional dental hygiene',
          title: 'Dental cleaning',
          accent: 'in Alcorcón',
          subtitle:
            'We remove the tartar your toothbrush can no longer shift and polish your teeth so the surface stays smooth. No anaesthetic and no pain, in San José de Valderas.',
          highlights: ['No anaesthetic, no pain', 'Ultrasound and polishing', 'As often as your mouth needs'],
        },
        intro: {
          eyebrow: 'Plaque and tartar',
          title: 'What your toothbrush',
          accent: 'can’t reach',
          paragraphs: [
            'The film on your teeth is a build-up of bacteria, saliva and food debris: <strong>dental plaque</strong>. A toothbrush removes it easily, but in the hard-to-reach areas it stays, hardens and turns into <strong>tartar</strong>.',
            'Tartar no longer comes off with a toothbrush and its rough surface traps even more plaque. It irritates the gum, which swells and bleeds: that is gingivitis. A professional cleaning removes it and leaves the tooth surface smooth.',
          ],
          photoAlt: 'Check-up with a dental mirror during a dental cleaning at Oteo Dental, Alcorcón',
          photoCaption: 'No anaesthetic: we clean above the gum.',
        },
        signs: {
          eyebrow: 'When to have one',
          title: 'Do you need',
          accent: 'a cleaning?',
          desc: 'These signs mean there is tartar or that the gum is inflamed:',
          items: [
            { title: 'Your gums bleed', desc: 'When you brush or floss. It is not normal: it is usually the first sign of gingivitis.' },
            { title: 'You can see tartar', desc: 'A yellowish or brown line along the gum, especially behind the lower front teeth.' },
            { title: 'Bad breath or a bad taste', desc: 'Caused by the bacteria that build up in tartar and along the gum.' },
            { title: 'Coffee, tea or tobacco stains', desc: 'A cleaning removes surface stains; the tooth’s own colour only changes with whitening.' },
          ],
        },
        options: {
          eyebrow: 'Cleaning or deep cleaning',
          title: 'Which cleaning',
          accent: 'do you need?',
          desc: 'Not all cleanings are the same: it depends on where the tartar is.',
          items: [
            { title: 'Dental cleaning', desc: 'Removes tartar and stains above the gum. It is what most healthy mouths, or mouths with gingivitis, need.' },
            {
              title: 'Deep cleaning (curettage)',
              desc: 'When tartar has gone below the gum and pockets have formed, the root is cleaned with ultrasound and curettes. It is the treatment for periodontitis.',
              href: 'periodoncia',
              linkLabel: 'Periodontics',
            },
            {
              title: 'Periodontal maintenance',
              desc: 'After treating periodontitis, regular cleanings at the frequency we set according to how your gums respond.',
              href: 'periodoncia',
              linkLabel: 'Periodontics',
            },
          ],
        },
        steps: {
          eyebrow: 'Step by step',
          title: 'What happens',
          accent: 'at your cleaning',
          desc: 'No anaesthetic: we only clean the part of the tooth above the gum.',
          items: [
            { title: 'Check-up', desc: 'We look at your teeth and gums to see where tartar builds up and whether anything else needs treating.' },
            { title: 'Ultrasound', desc: 'Vibrations break the tartar up and lift it off the tooth.' },
            { title: 'Polishing', desc: 'A gently abrasive paste smooths out irregularities so tartar finds it harder to come back.' },
            { title: 'Advice', desc: 'We show you which areas to focus on and how to clean between your teeth.' },
          ],
        },
        tips: {
          eyebrow: 'At home',
          title: 'To keep tartar away for longer',
          items: [
            'Brush at least twice a day with a fluoride toothpaste.',
            'Clean between your teeth with floss or interdental brushes once a day.',
            'If an area bleeds, keep brushing it: with good hygiene the gum recovers.',
            'Come back for check-ups as often as we recommend.',
          ],
        },
        faq: {
          title: 'Questions',
          accent: 'about dental cleaning',
          items: [
            {
              q: 'Does a dental cleaning hurt?',
              a: 'No. It does not need anaesthetic, because we only clean the part of the tooth above the gum. If any area feels sensitive, we can numb it at your request.',
            },
            {
              q: 'How often should I have a cleaning?',
              a: 'It depends on each mouth. Most people only need a check-up and cleaning once a year; if you build up tartar easily, smoke or have had periodontitis, we will recommend it more often.',
            },
            {
              q: 'Does cleaning wear down the enamel?',
              a: 'No. Ultrasound works on the tartar, not on the enamel, and polishing uses a gently abrasive paste that only smooths the surface.',
            },
            {
              q: 'Will a cleaning whiten my teeth?',
              a: 'It removes surface stains (coffee, tea, tobacco), so teeth usually look cleaner and brighter, but it does not change their natural colour. To lighten the shade there is teeth whitening.',
            },
            {
              q: 'Can I have a cleaning while pregnant?',
              a: 'Yes, and it is a good idea: during pregnancy hormonal changes make the gums swell and bleed more easily. Let us know you are pregnant when you book.',
            },
            {
              q: 'Is it normal for my gums to bleed after a cleaning?',
              a: 'If they were inflamed, a little bleeding during the cleaning and the next day is normal. With good hygiene it should stop within a few days; if it does not, we check for periodontitis.',
            },
          ],
        },
        schema: {
          name: 'Professional dental cleaning',
          alt: ['Dental cleaning', 'Professional dental hygiene', 'Scale and polish'],
          body: 'Teeth and gums',
          how: 'Removal of tartar above the gum with ultrasound and polishing of the tooth surface with a gently abrasive paste, without anaesthetic.',
          follow: 'Regular check-ups and cleanings, as often as each mouth needs.',
        },
      },
    },
  },

  protesis: {
    parent: 'rehabilitacion',
    specialist: 'beatriz',
    photo: img('protesis-removible', 644, 374),
    guides: ['gImplante'],
    more: ['implantes', 'rehabilitacion', 'ferula'],
    copy: {
      es: {
        meta: {
          title: 'Prótesis dental y dentaduras en Alcorcón | Oteo Dental',
          description:
            'Prótesis dentales en Alcorcón: dentaduras completas, prótesis parciales removibles, puentes y prótesis fijas sobre implantes. Te ayudamos a elegir.',
          ogAlt: 'Prótesis dental parcial removible hecha a medida, Oteo Dental',
        },
        hero: {
          badge: 'Rehabilitación oral',
          title: 'Prótesis dental',
          accent: 'en Alcorcón',
          subtitle:
            'Cuando faltan varios dientes o todos, una prótesis devuelve la función, el aspecto y la comodidad al comer y al hablar. Removible o fija sobre implantes: te explicamos cada opción con calma.',
          highlights: ['Completas o parciales', 'Removibles o fijas', 'Hechas a medida en laboratorio'],
        },
        intro: {
          eyebrow: 'Qué es una prótesis',
          title: 'Dientes nuevos,',
          accent: 'hechos a tu medida',
          paragraphs: [
            'Perder varios dientes cambia la forma de masticar, de hablar y de sonreír, y hace que los que quedan se muevan. Una prótesis repone esas piezas, o la arcada completa, y puede ser <strong>removible</strong> (de quitar y poner) o <strong>fija</strong>, anclada a dientes o a implantes.',
            'La planifica la Dra. Beatriz Oteo, Máster en Implanto-prótesis por la Universidad Complutense de Madrid, y se fabrica a medida en el laboratorio para que encaje con tu boca, tu mordida y tu sonrisa.',
          ],
          photoAlt: 'Prótesis parcial removible con estructura metálica y ganchos',
          photoCaption: 'Prótesis parcial removible.',
        },
        signs: {
          eyebrow: 'Para quién es',
          title: '¿Cuándo',
          accent: 'pensar en una prótesis?',
          desc: 'Una prótesis puede ser tu solución si te ves en alguno de estos casos:',
          items: [
            { title: 'Te faltan varios dientes', desc: 'Los huecos hacen que los dientes vecinos se muevan y que masticar cueste más.' },
            { title: 'Te faltan todos los dientes', desc: 'Una dentadura completa, removible o sobre implantes, devuelve la sonrisa y la masticación.' },
            { title: 'Tu prótesis ya no ajusta', desc: 'Con los años la encía y el hueso cambian: si se mueve, roza o duele, hay que revisarla.' },
            { title: 'Quieres dejar la de quitar y poner', desc: 'En muchos casos se puede pasar a una prótesis fija sobre implantes.' },
          ],
        },
        options: {
          eyebrow: 'Tipos de prótesis',
          title: 'Removible, fija',
          accent: 'o sobre implantes',
          desc: 'Cada tipo tiene sus ventajas y sus límites. Te ayudamos a elegir según tu caso.',
          items: [
            { title: 'Prótesis completa (dentadura)', desc: 'Repone todos los dientes de una arcada. Se apoya sobre la encía y se quita para limpiarla.' },
            {
              title: 'Prótesis parcial removible',
              desc: 'De quitar y poner, se sujeta a tus dientes con ganchos y topes. Suele tener algo de movilidad, así que puede resultar menos cómoda al masticar.',
            },
            {
              title: 'Puente fijo',
              desc: 'Se cementa sobre los dientes vecinos al hueco, que hay que tallar. Por eso, cuando es posible, hoy se prefieren los implantes.',
            },
            {
              title: 'Prótesis sobre implantes',
              desc: 'Dientes fijos anclados a implantes, desde una pieza hasta la arcada completa. Es la opción más cómoda para comer.',
              href: 'implantes',
              linkLabel: 'Implantes dentales',
            },
          ],
        },
        steps: {
          eyebrow: 'Paso a paso',
          title: 'De la primera visita',
          accent: 'a tu prótesis',
          desc: 'Cada prótesis se hace a medida, en varias citas.',
          items: [
            { title: 'Estudio', desc: 'Revisamos tu boca con radiografías y tomamos los registros para diseñar la prótesis.' },
            { title: 'Pruebas', desc: 'Probamos la posición de los dientes, la mordida y el color antes de terminarla.' },
            { title: 'Entrega', desc: 'Te la colocamos y te explicamos cómo ponerla, quitarla y limpiarla.' },
            { title: 'Ajustes y revisiones', desc: 'Los primeros días puede rozar: la ajustamos las veces que haga falta y la revisamos cada cierto tiempo.' },
          ],
        },
        tips: {
          eyebrow: 'En casa',
          title: 'Cuidar tu prótesis',
          items: [
            'Límpiala a diario fuera de la boca, con un cepillo y jabón neutro, sobre un lavabo con agua por si se cae.',
            'Quítate la prótesis removible para dormir, salvo que te indiquemos otra cosa, y guárdala limpia.',
            'Cepilla también tus encías y los dientes que te queden.',
            'Si roza, se mueve o se rompe, no la ajustes tú: pide cita.',
          ],
        },
        faq: {
          title: 'Preguntas frecuentes',
          accent: 'sobre las prótesis',
          items: [
            {
              q: '¿Prótesis removible o fija?',
              a: 'La removible es la prótesis de quitar y poner de toda la vida: se sujeta con ganchos o se apoya en la encía y suele tener algo de movilidad. Las opciones fijas, sobre implantes o en algunos casos puentes, son más cómodas para comer y más estéticas. Te ayudamos a elegir según tu caso.',
            },
            {
              q: '¿Cuánto se tarda en hacer una prótesis?',
              a: 'Depende del tipo y de tu boca. Una prótesis removible necesita varias citas de pruebas; una prótesis sobre implantes requiere además que el implante se integre en el hueso. En la primera visita te damos un plan con los plazos.',
            },
            {
              q: '¿Se nota que llevo prótesis?',
              a: 'Los dientes se eligen en forma y color para que encajen con tu cara y con los dientes que te queden. Las prótesis fijas sobre implantes son las que menos se notan; en las parciales removibles, los ganchos pueden verse en algunas zonas.',
            },
            {
              q: '¿Es normal que roce los primeros días?',
              a: 'Sí, la boca necesita un tiempo de adaptación y puede aparecer alguna rozadura. Ven a revisarla: la ajustamos para que deje de molestar.',
            },
            {
              q: '¿Cada cuánto hay que revisar la prótesis?',
              a: 'El hueso y la encía cambian con los años, así que una prótesis removible puede dejar de ajustar. La revisamos periódicamente y, si hace falta, adaptamos su base (rebase) o la sustituimos.',
            },
          ],
        },
        schema: {
          name: 'Prótesis dental',
          alt: ['Dentadura postiza', 'Prótesis dental removible', 'Prótesis sobre implantes'],
          body: 'Dientes y maxilares',
          how: 'Diseño y fabricación a medida en laboratorio de prótesis completas, parciales removibles o fijas sobre dientes o implantes, con pruebas y ajustes en consulta.',
          follow: 'Revisiones periódicas y ajustes o rebases cuando cambia el ajuste.',
        },
      },
      en: {
        meta: {
          title: 'Dentures and dental prostheses in Alcorcón | Oteo Dental',
          description:
            'Dentures in Alcorcón, Madrid: full dentures, removable partial dentures, bridges and fixed teeth on implants. We help you choose the right option.',
          ogAlt: 'Custom-made removable partial denture, Oteo Dental',
        },
        hero: {
          badge: 'Oral rehabilitation',
          title: 'Dentures',
          accent: 'in Alcorcón',
          subtitle:
            'When several teeth or all of them are missing, a prosthesis gives you back function, appearance and comfort when eating and speaking. Removable or fixed on implants: we explain every option calmly.',
          highlights: ['Full or partial', 'Removable or fixed', 'Custom-made in a laboratory'],
        },
        intro: {
          eyebrow: 'What a prosthesis is',
          title: 'New teeth,',
          accent: 'made to measure',
          paragraphs: [
            'Losing several teeth changes the way you chew, speak and smile, and lets the remaining teeth drift. A prosthesis replaces those teeth, or a whole arch, and it can be <strong>removable</strong> (taken in and out) or <strong>fixed</strong>, anchored to teeth or to implants.',
            'It is planned by Dr Beatriz Oteo, who holds a Master’s in Implant Prosthodontics from the Complutense University of Madrid, and made to measure in the laboratory to fit your mouth, your bite and your smile.',
          ],
          photoAlt: 'Removable partial denture with a metal framework and clasps',
          photoCaption: 'Removable partial denture.',
        },
        signs: {
          eyebrow: 'Who it is for',
          title: 'When to think',
          accent: 'about a prosthesis',
          desc: 'A prosthesis may be the answer if any of these sounds familiar:',
          items: [
            { title: 'You are missing several teeth', desc: 'Gaps let the neighbouring teeth drift and make chewing harder.' },
            { title: 'You have no teeth left', desc: 'A full denture, removable or on implants, gives you back your smile and your bite.' },
            { title: 'Your denture no longer fits', desc: 'Gums and bone change over the years: if it moves, rubs or hurts, it needs checking.' },
            { title: 'You want to stop taking it in and out', desc: 'In many cases you can move to fixed teeth on implants.' },
          ],
        },
        options: {
          eyebrow: 'Types of prosthesis',
          title: 'Removable, fixed',
          accent: 'or on implants',
          desc: 'Each type has its strengths and limits. We help you choose for your case.',
          items: [
            { title: 'Full denture', desc: 'Replaces all the teeth in an arch. It rests on the gum and comes out for cleaning.' },
            {
              title: 'Removable partial denture',
              desc: 'Taken in and out, it is held to your teeth with clasps and rests. It usually moves a little, so it can be less comfortable for chewing.',
            },
            {
              title: 'Fixed bridge',
              desc: 'Cemented onto the teeth either side of the gap, which have to be reshaped. That is why implants are preferred today whenever possible.',
            },
            {
              title: 'Teeth on implants',
              desc: 'Fixed teeth anchored to implants, from a single tooth to a full arch. The most comfortable option for eating.',
              href: 'implantes',
              linkLabel: 'Dental implants',
            },
          ],
        },
        steps: {
          eyebrow: 'Step by step',
          title: 'From the first visit',
          accent: 'to your new teeth',
          desc: 'Every prosthesis is made to measure, over several appointments.',
          items: [
            { title: 'Assessment', desc: 'We check your mouth with X-rays and take the records needed to design the prosthesis.' },
            { title: 'Try-ins', desc: 'We test the position of the teeth, the bite and the shade before it is finished.' },
            { title: 'Fitting', desc: 'We fit it and show you how to put it in, take it out and clean it.' },
            { title: 'Adjustments and check-ups', desc: 'It may rub at first: we adjust it as often as needed and check it regularly.' },
          ],
        },
        tips: {
          eyebrow: 'At home',
          title: 'Looking after your denture',
          items: [
            'Clean it every day outside your mouth with a brush and mild soap, over a basin of water in case you drop it.',
            'Take a removable denture out at night unless we advise otherwise, and keep it clean.',
            'Brush your gums and any remaining teeth too.',
            'If it rubs, moves or breaks, don’t adjust it yourself: book a visit.',
          ],
        },
        faq: {
          title: 'Questions',
          accent: 'about dentures',
          items: [
            {
              q: 'Removable or fixed?',
              a: 'A removable denture is the classic take-out denture: it is held with clasps or rests on the gum and usually moves a little. Fixed options, on implants or in some cases bridges, are more comfortable for eating and look more natural. We help you choose for your case.',
            },
            {
              q: 'How long does a denture take?',
              a: 'It depends on the type and on your mouth. A removable denture needs several try-in appointments; teeth on implants also need the implant to bond with the bone first. At the first visit we give you a plan with the timings.',
            },
            {
              q: 'Will people notice?',
              a: 'The teeth are chosen in shape and shade to suit your face and any teeth you still have. Fixed teeth on implants are the least noticeable; with removable partial dentures the clasps can show in some areas.',
            },
            {
              q: 'Is it normal for it to rub at first?',
              a: 'Yes, your mouth needs time to adapt and a sore spot can appear. Come in and we will adjust it so it stops bothering you.',
            },
            {
              q: 'How often should a denture be checked?',
              a: 'Bone and gums change over the years, so a removable denture can stop fitting well. We check it regularly and, when needed, reline its base or replace it.',
            },
          ],
        },
        schema: {
          name: 'Dental prosthesis',
          alt: ['Dentures', 'Removable denture', 'Implant-supported prosthesis'],
          body: 'Teeth and jaws',
          how: 'Custom laboratory design and manufacture of full, removable partial or fixed prostheses on teeth or implants, with try-ins and chairside adjustments.',
          follow: 'Regular check-ups, with adjustments or relines when the fit changes.',
        },
      },
    },
  },

  ortodonciaInfantil: {
    parent: 'ortodoncia',
    specialist: 'marta',
    photo: img('ortodoncia-brackets', 1029, 682),
    guides: ['gNinos', 'gInvisalign'],
    more: ['ortodoncia', 'odontopediatria', 'invisalign'],
    copy: {
      es: {
        meta: {
          title: 'Ortodoncia infantil en Alcorcón | Oteo Dental',
          description:
            'Ortodoncia para niños en Alcorcón: valoración del crecimiento, prevención de maloclusiones y brackets con la Dra. Marta Oteo, Máster en Ortodoncia (UCM).',
          ogAlt: 'Ortodoncia con brackets en Oteo Dental, Alcorcón',
        },
        hero: {
          badge: 'Ortodoncia para niños',
          title: 'Ortodoncia infantil',
          accent: 'en Alcorcón',
          subtitle:
            'Mientras los niños crecen, sus maxilares todavía se pueden guiar. Por eso vigilamos su desarrollo y actuamos en el momento oportuno: ni antes ni después.',
          highlights: ['Valoración del crecimiento', 'Prevención de maloclusiones', 'Dra. Marta Oteo, Máster en Ortodoncia'],
        },
        intro: {
          eyebrow: 'Por qué en la infancia',
          title: 'El mejor momento',
          accent: 'es mientras crecen',
          paragraphs: [
            'La ortodoncia corrige los problemas de mordida que causan el apiñamiento de los dientes o la falta de coordinación entre el maxilar y la mandíbula. En los niños, además, los huesos todavía están creciendo y se pueden <strong>guiar</strong>.',
            'Por eso la ortodoncia infantil empieza con una <strong>valoración</strong>: la Dra. Marta Oteo estudia cómo salen los dientes y cómo crecen los maxilares, y te dice si hay que actuar ya o si basta con vigilarlo. Muchas veces la respuesta es esperar.',
            'Se suele recomendar una primera valoración hacia los 6 o 7 años, cuando conviven los dientes de leche con los primeros definitivos.',
          ],
          photoAlt: 'Dientes con brackets durante un tratamiento de ortodoncia en Oteo Dental',
          photoCaption: 'Los brackets son la técnica más usada en niños.',
        },
        signs: {
          eyebrow: 'Señales',
          title: '¿Cuándo hace falta',
          accent: 'ortodoncia en niños?',
          desc: 'Pide una valoración si notas alguna de estas señales:',
          items: [
            { title: 'Se chupa el dedo', desc: 'O usa chupete o biberón mucho tiempo: son hábitos que pueden deformar el paladar y mover los dientes.' },
            { title: 'Pierde los dientes de leche muy pronto o muy tarde', desc: 'Altera el espacio que necesitan los dientes definitivos para salir en su sitio.' },
            { title: 'Dientes apiñados o que no encajan', desc: 'Dientes montados, mordida cruzada o dientes de arriba muy adelantados.' },
            { title: 'Maxilares desproporcionados', desc: 'La mandíbula se ve muy adelantada o muy atrasada respecto al maxilar.' },
            { title: 'Se muerde las mejillas o el paladar', desc: 'Puede indicar que la mordida no cierra como debería.' },
            { title: 'Respira por la boca', desc: 'Respirar habitualmente con la boca abierta influye en cómo crece el paladar.' },
          ],
        },
        options: {
          eyebrow: 'Tratamientos',
          title: 'Una técnica',
          accent: 'para cada momento',
          desc: 'Según la edad y el problema, elegimos lo más adecuado.',
          items: [
            { title: 'Vigilancia y prevención', desc: 'Revisiones periódicas para seguir el recambio de los dientes y corregir hábitos a tiempo.' },
            { title: 'Ortodoncia interceptiva', desc: 'Aparatos que guían el crecimiento de los maxilares o crean espacio cuando conviene actuar pronto.' },
            { title: 'Brackets', desc: 'Metálicos o estéticos: es la técnica más utilizada en niños para alinear los dientes definitivos.' },
            {
              title: 'Invisalign en adolescentes',
              desc: 'Cuando ya han salido los dientes definitivos, los alineadores transparentes pueden ser una opción.',
              href: 'invisalign',
              linkLabel: 'Invisalign',
            },
          ],
        },
        steps: {
          eyebrow: 'Paso a paso',
          title: 'Cómo es',
          accent: 'el tratamiento',
          desc: 'Antes de decidir nada, estudiamos su caso con calma.',
          items: [
            { title: 'Valoración', desc: 'Exploramos su boca y te preguntamos por hábitos como el chupete, el dedo o la respiración.' },
            { title: 'Estudio', desc: 'Si hace falta tratar, tomamos fotos, radiografías y registros de su boca.' },
            { title: 'Plan', desc: 'Te explicamos qué hacer y cuándo, y te damos el presupuesto detallado por escrito.' },
            { title: 'Revisiones', desc: 'Seguimos su crecimiento y ajustamos el tratamiento hasta el final, con la retención incluida.' },
          ],
        },
        tips: {
          eyebrow: 'En casa',
          title: 'Durante el tratamiento',
          items: [
            'Cepillado después de cada comida, con más cuidado alrededor de los brackets.',
            'Evitar alimentos muy duros o pegajosos si lleva aparatos fijos.',
            'Si lleva un aparato removible, usarlo las horas que le indiquemos.',
            'No faltar a las revisiones: el seguimiento es parte del tratamiento.',
          ],
        },
        faq: {
          title: 'Preguntas frecuentes',
          accent: 'sobre ortodoncia infantil',
          items: [
            {
              q: '¿A qué edad hay que llevar al niño al ortodoncista?',
              a: 'Se suele recomendar una primera valoración hacia los 6 o 7 años, aunque si notas alguna señal antes, consúltanos. No significa que vaya a llevar aparato: muchas veces basta con vigilar su crecimiento.',
            },
            {
              q: '¿Duelen los brackets?',
              a: 'Los primeros días después de colocarlos, o después de cada ajuste, es normal notar presión y algo de molestia al masticar. Suele pasar en pocos días.',
            },
            {
              q: '¿Cuánto dura la ortodoncia infantil?',
              a: 'Depende de cada caso. Una fase interceptiva suele durar meses, y la ortodoncia con brackets, más tiempo. En el plan de tratamiento te damos una estimación.',
            },
            {
              q: '¿Y si esperamos a que sea mayor?',
              a: 'Algunos problemas se corrigen igual de bien más adelante; otros, como ciertos problemas de crecimiento de los maxilares, son más fáciles de tratar mientras el niño crece. Por eso conviene valorarlo a tiempo.',
            },
            {
              q: '¿Hay que llevar retenedores después?',
              a: 'Sí. Al terminar, los dientes tienden a volver a su posición, así que se usan retenedores para mantener el resultado. Te explicamos cuáles y durante cuánto tiempo.',
            },
          ],
        },
        schema: {
          name: 'Ortodoncia infantil',
          alt: ['Ortodoncia para niños', 'Ortodoncia interceptiva', 'Brackets para niños'],
          body: 'Dientes y maxilares',
          how: 'Valoración del crecimiento y de la mordida y, cuando hace falta, tratamiento con aparatos interceptivos o brackets según la edad.',
          follow: 'Revisiones periódicas durante el crecimiento y retención al terminar.',
        },
      },
      en: {
        meta: {
          title: 'Children’s orthodontics in Alcorcón | Oteo Dental',
          description:
            'Orthodontics for children in Alcorcón, Madrid: growth assessment, prevention of bite problems and braces with Dr Marta Oteo, Master’s in Orthodontics.',
          ogAlt: 'Orthodontic treatment with braces at Oteo Dental, Alcorcón',
        },
        hero: {
          badge: 'Orthodontics for children',
          title: 'Children’s orthodontics',
          accent: 'in Alcorcón',
          subtitle:
            'While children are growing, their jaws can still be guided. That is why we follow their development and step in at the right moment: not too early, not too late.',
          highlights: ['Growth assessment', 'Prevention of bite problems', 'Dr Marta Oteo, Master’s in Orthodontics'],
        },
        intro: {
          eyebrow: 'Why in childhood',
          title: 'The best time',
          accent: 'is while they grow',
          paragraphs: [
            'Orthodontics corrects bite problems caused by crowded teeth or by the upper and lower jaws not matching. In children the bones are still growing, so they can also be <strong>guided</strong>.',
            'That is why children’s orthodontics starts with an <strong>assessment</strong>: Dr Marta Oteo looks at how the teeth are coming through and how the jaws are growing, and tells you whether to act now or simply keep an eye on it. Often the answer is to wait.',
            'A first assessment is usually recommended around the age of 6 or 7, when baby teeth and the first adult teeth are in the mouth together.',
          ],
          photoAlt: 'Teeth with braces during orthodontic treatment at Oteo Dental',
          photoCaption: 'Braces are the most common technique in children.',
        },
        signs: {
          eyebrow: 'Signs',
          title: 'When does a child',
          accent: 'need orthodontics?',
          desc: 'Book an assessment if you notice any of these signs:',
          items: [
            { title: 'Thumb sucking', desc: 'Or a long-term dummy or bottle: habits that can change the shape of the palate and move the teeth.' },
            { title: 'Baby teeth lost very early or very late', desc: 'It changes the space the adult teeth need to come through in the right place.' },
            { title: 'Crowded teeth or a bite that doesn’t fit', desc: 'Overlapping teeth, a crossbite or upper teeth that stick out a lot.' },
            { title: 'Jaws out of proportion', desc: 'The lower jaw looks very far forward or very far back compared with the upper jaw.' },
            { title: 'Biting the cheeks or palate', desc: 'It can mean the bite does not close as it should.' },
            { title: 'Mouth breathing', desc: 'Breathing with the mouth open as a habit affects how the palate grows.' },
          ],
        },
        options: {
          eyebrow: 'Treatments',
          title: 'A technique',
          accent: 'for every stage',
          desc: 'Depending on the age and the problem, we choose what suits best.',
          items: [
            { title: 'Monitoring and prevention', desc: 'Regular check-ups to follow how the teeth change and to correct habits in time.' },
            { title: 'Interceptive orthodontics', desc: 'Appliances that guide jaw growth or create space when it is best to act early.' },
            { title: 'Braces', desc: 'Metal or aesthetic: the most common technique in children to straighten the adult teeth.' },
            {
              title: 'Invisalign for teenagers',
              desc: 'Once the adult teeth are through, clear aligners can be an option.',
              href: 'invisalign',
              linkLabel: 'Invisalign',
            },
          ],
        },
        steps: {
          eyebrow: 'Step by step',
          title: 'How the treatment',
          accent: 'works',
          desc: 'Before deciding anything, we study the case calmly.',
          items: [
            { title: 'Assessment', desc: 'We examine their mouth and ask about habits such as a dummy, thumb sucking or breathing.' },
            { title: 'Records', desc: 'If treatment is needed, we take photos, X-rays and records of their mouth.' },
            { title: 'Plan', desc: 'We explain what to do and when, and give you a detailed written quote.' },
            { title: 'Check-ups', desc: 'We follow their growth and adjust the treatment until the end, retention included.' },
          ],
        },
        tips: {
          eyebrow: 'At home',
          title: 'During treatment',
          items: [
            'Brush after every meal, taking extra care around the braces.',
            'Avoid very hard or sticky food with fixed appliances.',
            'Wear a removable appliance for the hours we recommend.',
            'Don’t miss check-ups: follow-up is part of the treatment.',
          ],
        },
        faq: {
          title: 'Questions',
          accent: 'about children’s orthodontics',
          items: [
            {
              q: 'At what age should a child see an orthodontist?',
              a: 'A first assessment is usually recommended around the age of 6 or 7, but if you notice any sign earlier, ask us. It does not mean they will need a brace: often we just keep an eye on their growth.',
            },
            {
              q: 'Do braces hurt?',
              a: 'For the first few days after fitting, or after each adjustment, it is normal to feel pressure and some discomfort when chewing. It usually passes within days.',
            },
            {
              q: 'How long does children’s orthodontics take?',
              a: 'It depends on each case. An interceptive phase usually lasts months, and treatment with braces takes longer. The treatment plan gives you an estimate.',
            },
            {
              q: 'What if we wait until they are older?',
              a: 'Some problems can be corrected just as well later on; others, such as certain jaw growth problems, are easier to treat while the child is growing. That is why it is worth assessing in time.',
            },
            {
              q: 'Will they need retainers afterwards?',
              a: 'Yes. When treatment ends, teeth tend to drift back, so retainers keep the result. We explain which ones and for how long.',
            },
          ],
        },
        schema: {
          name: 'Children’s orthodontics',
          alt: ['Orthodontics for children', 'Interceptive orthodontics', 'Braces for children'],
          body: 'Teeth and jaws',
          how: 'Assessment of growth and bite and, when needed, treatment with interceptive appliances or braces depending on age.',
          follow: 'Regular check-ups during growth and retention at the end.',
        },
      },
    },
  },

  ferula: {
    parent: 'rehabilitacion',
    specialist: 'beatriz',
    guides: ['gImplante'],
    more: ['rehabilitacion', 'carillas', 'implantes'],
    copy: {
      es: {
        meta: {
          title: 'Férula de descarga y bruxismo en Alcorcón | Oteo Dental',
          description:
            'Férula de descarga a medida para el bruxismo en Alcorcón: protege tus dientes si los aprietas o rechinas por la noche. Valoración, ajuste y revisiones.',
          ogAlt: 'Férula de descarga a medida para el bruxismo, Oteo Dental',
        },
        hero: {
          badge: 'Bruxismo',
          title: 'Férula de descarga',
          accent: 'a tu medida',
          subtitle:
            '¿Aprietas o rechinas los dientes por la noche? Una férula hecha a medida protege tus dientes del desgaste y reparte la fuerza de la mordida mientras duermes.',
          highlights: ['Hecha a medida', 'Protege dientes, coronas e implantes', 'Ajustes y revisiones'],
        },
        intro: {
          eyebrow: 'El bruxismo',
          title: 'Apretar los dientes',
          accent: 'sin darte cuenta',
          paragraphs: [
            'El <strong>bruxismo</strong> es el hábito de apretar o rechinar los dientes, muchas veces mientras dormimos y sin ser conscientes. Está muy relacionado con el estrés y la tensión.',
            'Con el tiempo desgasta el esmalte, puede romper dientes, empastes o coronas y sobrecarga los músculos de la mandíbula y la articulación temporomandibular.',
            'La férula de descarga no cura el bruxismo, pero <strong>protege tus dientes</strong>: es una pieza de resina rígida, hecha a la medida de tu boca, que se coloca para dormir.',
          ],
          photoAlt: 'Ilustración de una férula de descarga sobre la arcada superior',
          photoCaption: 'Se coloca sobre los dientes para dormir.',
        },
        signs: {
          eyebrow: 'Señales',
          title: '¿Puedes tener',
          accent: 'bruxismo?',
          desc: 'Estas son las señales más habituales:',
          items: [
            { title: 'Dientes desgastados', desc: 'Los bordes se aplanan o aparecen pequeñas grietas en el esmalte.' },
            { title: 'Mandíbula cansada al despertar', desc: 'Dolor o rigidez en los músculos de la cara por la mañana.' },
            { title: 'Dolor de cabeza matutino', desc: 'Sobre todo en las sienes, al levantarte.' },
            { title: 'Sensibilidad dental', desc: 'El desgaste deja el diente más expuesto al frío y al calor.' },
            { title: 'Ruido al rechinar', desc: 'A menudo es la persona con la que duermes quien lo nota.' },
            { title: 'Chasquidos al abrir la boca', desc: 'Molestias o ruidos en la articulación, delante del oído.' },
          ],
        },
        options: {
          eyebrow: 'Por qué a medida',
          title: 'Una férula',
          accent: 'hecha para ti',
          desc: 'La diferencia está en el ajuste y en el seguimiento.',
          items: [
            { title: 'Ajustada a tu mordida', desc: 'Se fabrica a partir de los registros de tu boca, así que encaja con precisión y la mordida apoya de forma equilibrada.' },
            {
              title: 'Protege tus tratamientos',
              desc: 'Si llevas carillas, coronas o implantes, la férula los protege de la sobrecarga de la noche.',
              href: 'carillas',
              linkLabel: 'Carillas dentales',
            },
            { title: 'Se revisa y se ajusta', desc: 'La revisamos periódicamente y la ajustamos si cambia tu mordida o se desgasta.' },
            { title: 'No es una férula de farmacia', desc: 'Las férulas blandas genéricas no se adaptan a tu mordida ni se pueden ajustar.' },
          ],
        },
        steps: {
          eyebrow: 'Paso a paso',
          title: 'Cómo se hace',
          accent: 'tu férula',
          desc: 'Dos citas y unas revisiones para comprobar que sigue bien ajustada.',
          items: [
            { title: 'Valoración', desc: 'Revisamos el desgaste de tus dientes, tu mordida, los músculos y la articulación.' },
            { title: 'Registros', desc: 'Tomamos impresiones o un escaneado de tus arcadas.' },
            { title: 'Fabricación', desc: 'El laboratorio la fabrica a medida en resina rígida.' },
            { title: 'Entrega y ajuste', desc: 'Te la probamos, ajustamos la mordida y te explicamos cómo usarla y limpiarla.' },
          ],
        },
        tips: {
          eyebrow: 'En casa',
          title: 'Cuidar tu férula',
          items: [
            'Límpiala cada mañana con un cepillo suave y agua fría o jabón neutro.',
            'Guárdala seca en su estuche y lejos del calor, que puede deformarla.',
            'Tráela a las revisiones para comprobar su ajuste.',
            'Si se rompe o deja de encajar, pide cita.',
          ],
        },
        faq: {
          title: 'Preguntas frecuentes',
          accent: 'sobre la férula de descarga',
          items: [
            {
              q: '¿La férula cura el bruxismo?',
              a: 'No. El bruxismo está relacionado con el estrés y el sueño; la férula protege los dientes y reparte la carga sobre la mandíbula mientras duermes. Si hay mucha tensión muscular, puede ayudar combinarla con otras medidas, como técnicas de relajación o fisioterapia.',
            },
            {
              q: '¿Sirve una férula de farmacia?',
              a: 'Las férulas blandas genéricas no se ajustan a tu mordida y no se pueden revisar ni ajustar. Para el bruxismo se recomienda una férula de descarga rígida hecha a medida.',
            },
            {
              q: '¿Cuánto tiempo hay que llevarla?',
              a: 'Se usa para dormir mientras dure el bruxismo, que en muchas personas es durante años. La revisamos periódicamente para comprobar su ajuste y su desgaste.',
            },
            {
              q: '¿Puede cambiar mi mordida?',
              a: 'Una férula de descarga bien diseñada y revisada no está pensada para mover los dientes. Por eso es importante que esté hecha a medida y que acudas a las revisiones.',
            },
            {
              q: '¿Cómo se limpia?',
              a: 'Cada mañana, con un cepillo suave y agua fría o jabón neutro. No uses agua caliente, que puede deformarla, y guárdala seca en su estuche.',
            },
          ],
        },
        schema: {
          name: 'Férula de descarga',
          alt: ['Férula para el bruxismo', 'Férula oclusal', 'Protector nocturno dental'],
          body: 'Dientes, músculos masticatorios y articulación temporomandibular',
          how: 'Férula oclusal rígida de resina fabricada a medida a partir de registros de las arcadas y ajustada en consulta.',
          follow: 'Revisiones periódicas del ajuste y del desgaste.',
        },
      },
      en: {
        meta: {
          title: 'Night guard for bruxism in Alcorcón | Oteo Dental',
          description:
            'Custom night guard for bruxism in Alcorcón, Madrid: protects your teeth if you clench or grind at night. Assessment, fitting and regular check-ups.',
          ogAlt: 'Custom night guard for bruxism, Oteo Dental',
        },
        hero: {
          badge: 'Bruxism',
          title: 'Night guard',
          accent: 'made for you',
          subtitle:
            'Do you clench or grind your teeth at night? A custom-made night guard protects your teeth from wear and spreads the force of your bite while you sleep.',
          highlights: ['Custom-made', 'Protects teeth, crowns and implants', 'Adjustments and check-ups'],
        },
        intro: {
          eyebrow: 'Bruxism',
          title: 'Clenching your teeth',
          accent: 'without realising',
          paragraphs: [
            '<strong>Bruxism</strong> is the habit of clenching or grinding your teeth, often while asleep and without being aware of it. It is closely linked to stress and tension.',
            'Over time it wears down the enamel, can break teeth, fillings or crowns, and overloads the jaw muscles and the temporomandibular joint.',
            'A night guard does not cure bruxism, but it <strong>protects your teeth</strong>: it is a piece of hard resin, made to fit your mouth, that you wear to sleep.',
          ],
          photoAlt: 'Illustration of a night guard over the upper arch',
          photoCaption: 'Worn over the teeth at night.',
        },
        signs: {
          eyebrow: 'Signs',
          title: 'Could you have',
          accent: 'bruxism?',
          desc: 'These are the most common signs:',
          items: [
            { title: 'Worn teeth', desc: 'The edges flatten or small cracks appear in the enamel.' },
            { title: 'Tired jaw on waking', desc: 'Pain or stiffness in the face muscles in the morning.' },
            { title: 'Morning headaches', desc: 'Especially around the temples when you get up.' },
            { title: 'Sensitive teeth', desc: 'Wear leaves the tooth more exposed to cold and heat.' },
            { title: 'Grinding noises', desc: 'Often it is the person you sleep with who notices.' },
            { title: 'Clicking when you open', desc: 'Discomfort or noises in the joint, just in front of the ear.' },
          ],
        },
        options: {
          eyebrow: 'Why custom-made',
          title: 'A guard',
          accent: 'made for you',
          desc: 'The difference is in the fit and the follow-up.',
          items: [
            { title: 'Fitted to your bite', desc: 'It is made from records of your mouth, so it fits precisely and your bite rests evenly.' },
            {
              title: 'Protects your treatments',
              desc: 'If you have veneers, crowns or implants, the guard protects them from night-time overload.',
              href: 'carillas',
              linkLabel: 'Dental veneers',
            },
            { title: 'Checked and adjusted', desc: 'We check it regularly and adjust it if your bite changes or it wears.' },
            { title: 'Not a pharmacy guard', desc: 'Generic soft guards do not adapt to your bite and cannot be adjusted.' },
          ],
        },
        steps: {
          eyebrow: 'Step by step',
          title: 'How your guard',
          accent: 'is made',
          desc: 'Two appointments, then check-ups to make sure it still fits well.',
          items: [
            { title: 'Assessment', desc: 'We check the wear on your teeth, your bite, the muscles and the joint.' },
            { title: 'Records', desc: 'We take impressions or a scan of your arches.' },
            { title: 'Manufacture', desc: 'The laboratory makes it to measure in hard resin.' },
            { title: 'Fitting', desc: 'We try it in, adjust the bite and show you how to wear and clean it.' },
          ],
        },
        tips: {
          eyebrow: 'At home',
          title: 'Looking after your guard',
          items: [
            'Clean it every morning with a soft brush and cold water or mild soap.',
            'Keep it dry in its case and away from heat, which can warp it.',
            'Bring it to your check-ups so we can check the fit.',
            'If it breaks or stops fitting, book a visit.',
          ],
        },
        faq: {
          title: 'Questions',
          accent: 'about night guards',
          items: [
            {
              q: 'Does a night guard cure bruxism?',
              a: 'No. Bruxism is linked to stress and sleep; the guard protects the teeth and spreads the load on the jaw while you sleep. If there is a lot of muscle tension, it can help to combine it with other measures, such as relaxation techniques or physiotherapy.',
            },
            {
              q: 'Will a pharmacy guard do?',
              a: 'Generic soft guards do not fit your bite and cannot be checked or adjusted. For bruxism, a hard, custom-made night guard is recommended.',
            },
            {
              q: 'How long do I need to wear it?',
              a: 'You wear it at night for as long as the bruxism lasts, which for many people is years. We check its fit and wear regularly.',
            },
            {
              q: 'Can it change my bite?',
              a: 'A well-designed, regularly checked night guard is not meant to move teeth. That is why it matters that it is custom-made and that you come to your check-ups.',
            },
            {
              q: 'How do I clean it?',
              a: 'Every morning, with a soft brush and cold water or mild soap. Don’t use hot water, which can warp it, and keep it dry in its case.',
            },
          ],
        },
        schema: {
          name: 'Night guard (occlusal splint)',
          alt: ['Bruxism splint', 'Occlusal splint', 'Night guard'],
          body: 'Teeth, chewing muscles and temporomandibular joint',
          how: 'Hard resin occlusal splint made to measure from records of the arches and adjusted in the surgery.',
          follow: 'Regular checks of fit and wear.',
        },
      },
    },
  },
};
