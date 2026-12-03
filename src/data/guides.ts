/**
 * Patient guides (/guias/): answers to the questions patients ask most, for
 * search engines and AI assistants as much as for people. Health advice, so
 * every guide stays a draft until a dentist has reviewed it (data/guideStatus.ts).
 *
 * Text blocks are HTML strings (<strong>, <a>) or lists. `{{routeKey}}` inside
 * an href is replaced by that page's URL in the guide's language.
 */
import type { RouteKey, GuideKey, Lang } from '../i18n/routes';

export type GuideBlock = string | { list: string[] };

export type GuideCopy = {
  meta: { title: string; description: string };
  /** Short title for cards, breadcrumbs and links. */
  title: string;
  /** The question, as the page H1. */
  question: string;
  lead: string;
  /** Self-contained answer shown first ("In short") and quoted by search engines. */
  answer: string;
  keyPoints: string[];
  sections: { h: string; blocks: GuideBlock[] }[];
  whenToSee: { title: string; items: string[] };
};

export type Guide = {
  /** Main treatment page of the topic (byline area and first related link). */
  topic: RouteKey;
  related: RouteKey[];
  /** First publication and last substantive update (ISO dates). */
  published: string;
  updated: string;
  copy: Record<Lang, GuideCopy>;
};

export const GUIDES: Record<GuideKey, Guide> = {
  gImplante: {
    topic: 'implantes',
    related: ['implantes', 'periodoncia', 'ferula', 'protesis'],
    published: '2026-12-03',
    updated: '2026-12-03',
    copy: {
      es: {
        meta: {
          title: '¿Cuánto dura un implante dental? | Oteo Dental',
          description:
            'Un implante bien cuidado puede durar muchos años, a menudo toda la vida. Qué dicen los estudios, qué lo hace fallar y cómo cuidarlo. Guía de Oteo Dental.',
        },
        title: '¿Cuánto dura un implante dental?',
        question: '¿Cuánto dura un implante dental?',
        lead: 'Es una de las preguntas que más nos hacen antes de reponer un diente. La respuesta corta: mucho, si se cuida. La larga depende de unos pocos factores que conviene conocer.',
        answer:
          'Un implante dental bien integrado en el hueso y bien cuidado puede durar muchos años y, en muchas personas, toda la vida. Los estudios a largo plazo sitúan su supervivencia por encima del 90 % a los diez años. La corona que va encima sí puede desgastarse y cambiarse con el tiempo, sin tocar el implante. Lo que más influye es la higiene, las revisiones, el tabaco y la salud de las encías.',
        keyPoints: [
          'La raíz de titanio está pensada para ser permanente',
          'La corona puede necesitar renovarse con los años',
          'La periimplantitis es la principal causa de pérdida tardía',
          'Higiene, revisiones y no fumar marcan la diferencia',
        ],
        sections: [
          {
            h: 'El implante y la corona no duran lo mismo',
            blocks: [
              'Un implante tiene dos partes. La <strong>raíz de titanio</strong>, que se coloca en el hueso y se une a él (osteointegración), está pensada para quedarse de forma permanente. Sobre ella va la <strong>corona</strong>, el diente que se ve, hecha a medida en el laboratorio.',
              'La corona soporta la masticación todos los días, así que con los años puede desgastarse, mancharse o fracturarse, sobre todo si aprietas los dientes. Cuando eso pasa, se sustituye la corona sin tocar el implante.',
            ],
          },
          {
            h: 'Qué dicen los estudios',
            blocks: [
              'Los implantes son uno de los tratamientos más estudiados de la odontología. Las revisiones científicas con seguimientos de diez años o más sitúan su supervivencia por encima del 90 %: la gran mayoría siguen en boca y funcionando una década después.',
              'Lo que pase en cada persona depende de su salud, de su hueso y, sobre todo, de cómo cuide el implante después.',
            ],
          },
          {
            h: 'Qué hace que un implante dure o falle',
            blocks: [
              {
                list: [
                  '<strong>La higiene</strong>: la placa se acumula alrededor del implante igual que en un diente.',
                  '<strong>Las revisiones</strong>: permiten detectar a tiempo la inflamación de la encía.',
                  '<strong>El tabaco</strong>: dificulta la unión con el hueso y aumenta el riesgo de infección.',
                  '<strong>La periodontitis</strong>: quien la ha tenido tiene más riesgo, así que hay que controlarla antes y después.',
                  '<strong>La diabetes mal controlada</strong>: retrasa la cicatrización y favorece las infecciones.',
                  '<strong>El bruxismo</strong>: apretar o rechinar los dientes sobrecarga el implante y la corona.',
                ],
              },
            ],
          },
          {
            h: 'La periimplantitis, el principal enemigo',
            blocks: [
              'Es una infección de la encía y del hueso que rodean el implante, parecida a la periodontitis. Empieza con una encía inflamada que sangra (mucositis) y, si no se trata, va destruyendo el hueso que lo sujeta.',
              'Al principio no duele, por eso las revisiones son tan importantes: detectada a tiempo, la mucositis es reversible con una limpieza profesional y una buena higiene.',
            ],
          },
          {
            h: 'Cómo cuidar tu implante',
            blocks: [
              {
                list: [
                  'Cepíllalo como un diente más, dos veces al día, sin olvidar la zona junto a la encía.',
                  'Limpia a su alrededor con cepillos interdentales o seda dental.',
                  'Ven a las revisiones y limpiezas con la frecuencia que te indiquemos.',
                  'Si aprietas los dientes por la noche, protégelo con una <a href="{{ferula}}">férula de descarga</a>.',
                  'Si fumas, dejarlo es lo mejor que puedes hacer por tu implante.',
                ],
              },
            ],
          },
        ],
        whenToSee: {
          title: 'Pide cita si notas…',
          items: [
            'Sangrado o inflamación alrededor del implante',
            'Que la corona se mueve o hace ruido al morder',
            'Dolor, mal sabor o pus junto al implante',
            'Cambios en cómo encaja tu mordida',
          ],
        },
      },
      en: {
        meta: {
          title: 'How long do dental implants last? | Oteo Dental',
          description:
            'A well-cared-for implant can last many years, often a lifetime. What the research says, what makes implants fail and how to look after yours.',
        },
        title: 'How long do dental implants last?',
        question: 'How long does a dental implant last?',
        lead: 'It is one of the questions we hear most before replacing a tooth. The short answer: a long time, if you look after it. The long answer depends on a few factors worth knowing.',
        answer:
          'A dental implant that has bonded well with the bone and is well looked after can last many years and, for many people, a lifetime. Long-term studies put implant survival above 90% at ten years. The crown on top can wear and be replaced over time without touching the implant. Hygiene, check-ups, smoking and gum health matter most.',
        keyPoints: [
          'The titanium root is meant to be permanent',
          'The crown may need replacing over the years',
          'Peri-implantitis is the main cause of late implant loss',
          'Hygiene, check-ups and not smoking make the difference',
        ],
        sections: [
          {
            h: 'The implant and the crown don’t last the same',
            blocks: [
              'An implant has two parts. The <strong>titanium root</strong>, placed in the bone and fused with it (osseointegration), is designed to stay for good. On top sits the <strong>crown</strong>, the visible tooth, made to measure in the laboratory.',
              'The crown takes the load of chewing every day, so over the years it can wear, stain or chip, especially if you clench your teeth. When that happens, the crown is replaced without touching the implant.',
            ],
          },
          {
            h: 'What the research says',
            blocks: [
              'Implants are one of the most studied treatments in dentistry. Scientific reviews with ten or more years of follow-up put their survival above 90%: the vast majority are still in place and working a decade later.',
              'What happens for each person depends on their health, their bone and, above all, how they look after the implant afterwards.',
            ],
          },
          {
            h: 'What makes an implant last, or fail',
            blocks: [
              {
                list: [
                  '<strong>Hygiene</strong>: plaque builds up around an implant just as it does on a tooth.',
                  '<strong>Check-ups</strong>: they catch gum inflammation early.',
                  '<strong>Smoking</strong>: it hinders bonding with the bone and raises the risk of infection.',
                  '<strong>Gum disease</strong>: people who have had periodontitis are at higher risk, so it must be controlled before and after.',
                  '<strong>Poorly controlled diabetes</strong>: it slows healing and favours infection.',
                  '<strong>Bruxism</strong>: clenching or grinding overloads the implant and the crown.',
                ],
              },
            ],
          },
          {
            h: 'Peri-implantitis, the main enemy',
            blocks: [
              'It is an infection of the gum and bone around the implant, similar to periodontitis. It starts as an inflamed, bleeding gum (mucositis) and, if left untreated, gradually destroys the bone that holds the implant.',
              'At first it does not hurt, which is why check-ups matter so much: caught early, mucositis is reversible with a professional cleaning and good hygiene.',
            ],
          },
          {
            h: 'How to look after your implant',
            blocks: [
              {
                list: [
                  'Brush it like any other tooth, twice a day, including the area next to the gum.',
                  'Clean around it with interdental brushes or floss.',
                  'Come for check-ups and cleanings as often as we recommend.',
                  'If you clench your teeth at night, protect it with a <a href="{{ferula}}">night guard</a>.',
                  'If you smoke, quitting is the best thing you can do for your implant.',
                ],
              },
            ],
          },
        ],
        whenToSee: {
          title: 'Book a visit if you notice…',
          items: [
            'Bleeding or swelling around the implant',
            'The crown moving or clicking when you bite',
            'Pain, a bad taste or pus near the implant',
            'Changes in how your bite fits together',
          ],
        },
      },
    },
  },

  gInvisalign: {
    topic: 'ortodoncia',
    related: ['ortodoncia', 'invisalign', 'ortodonciaInfantil'],
    published: '2026-12-03',
    updated: '2026-12-03',
    copy: {
      es: {
        meta: {
          title: '¿Invisalign o brackets? Cómo elegir | Oteo Dental',
          description:
            'Invisalign o brackets: diferencias en estética, comodidad, higiene, constancia y tipo de caso para elegir bien tu ortodoncia. Guía de Oteo Dental, Alcorcón.',
        },
        title: '¿Invisalign o brackets?',
        question: '¿Invisalign o brackets? Cómo elegir',
        lead: 'Las dos técnicas mueven los dientes de forma eficaz. La diferencia está en cómo encajan con tu caso, con tu día a día y con tu constancia.',
        answer:
          'Tanto Invisalign como los brackets corrigen la posición de los dientes y la mordida. Invisalign usa alineadores transparentes que se quitan para comer y cepillarse, pero hay que llevarlos entre 20 y 22 horas al día. Los brackets van fijos, así que no dependen de la constancia, y siguen siendo la técnica más usada en niños. Lo que mejor encaja con tu caso lo decide la ortodoncista después de estudiarlo.',
        keyPoints: [
          'Las dos técnicas son eficaces',
          'Invisalign exige llevar los alineadores 20–22 h al día',
          'Los brackets no dependen de tu constancia',
          'Después de cualquiera de las dos hacen falta retenedores',
        ],
        sections: [
          {
            h: 'Cómo funciona cada uno',
            blocks: [
              '<strong>Los brackets</strong> son pequeñas piezas metálicas o estéticas (del color del diente) que se pegan a cada diente y se unen con un arco. El arco hace la fuerza que mueve los dientes y se ajusta en las revisiones.',
              '<strong>Invisalign</strong> usa una serie de alineadores transparentes hechos a medida. Cada juego mueve los dientes un poco y se cambia por el siguiente según el plan, que puedes ver desde el principio hasta la posición final.',
            ],
          },
          {
            h: 'Las diferencias que más se notan en el día a día',
            blocks: [
              {
                list: [
                  '<strong>Estética</strong>: los alineadores apenas se ven; los brackets estéticos se notan menos que los metálicos.',
                  '<strong>Comida</strong>: con Invisalign te quitas los alineadores para comer; con brackets conviene evitar alimentos muy duros o pegajosos.',
                  '<strong>Higiene</strong>: los alineadores se quitan para cepillarte; con brackets la limpieza lleva más tiempo y cuidado.',
                  '<strong>Constancia</strong>: los alineadores solo funcionan si los llevas puestos; los brackets trabajan siempre.',
                  '<strong>Molestias</strong>: con los dos se nota presión los primeros días de cada cambio o ajuste; los brackets pueden rozar las mejillas al principio.',
                ],
              },
            ],
          },
          {
            h: 'Cuándo suelen encajar mejor los brackets',
            blocks: [
              'En niños, y en quien sabe que le costará llevar los alineadores puestos tantas horas, los brackets son una apuesta segura porque no dependen de la constancia. También pueden ser la opción más predecible para algunos movimientos complejos, según el caso.',
            ],
          },
          {
            h: 'Cuándo suele encajar mejor Invisalign',
            blocks: [
              'En adultos y adolescentes que quieren una ortodoncia discreta, que llevan bien la disciplina de usar los alineadores y que valoran poder comer y cepillarse sin aparatos. Hoy los alineadores resuelven muchos casos, también algunos complejos. Lo vemos en la <a href="{{invisalign}}">valoración de Invisalign</a>.',
            ],
          },
          {
            h: '¿Cuánto dura cada tratamiento?',
            blocks: [
              'Depende sobre todo del caso, más que de la técnica. En la valoración te damos una estimación de la duración y, con Invisalign, ves el plan completo antes de empezar.',
            ],
          },
          {
            h: 'Después: los retenedores',
            blocks: [
              'Con cualquiera de las dos técnicas, al terminar los dientes tienden a volver a su sitio. Por eso se usan retenedores, fijos o removibles, para mantener el resultado.',
            ],
          },
        ],
        whenToSee: {
          title: 'Pide una valoración si…',
          items: [
            'Tienes los dientes apiñados o separados',
            'Tu mordida no encaja o notas que muerdes de lado',
            'Ya llevaste ortodoncia y los dientes se han movido',
            'Quieres saber si tu caso es para Invisalign',
          ],
        },
      },
      en: {
        meta: {
          title: 'Invisalign or braces? How to choose | Oteo Dental',
          description:
            'Invisalign or braces: differences in looks, comfort, hygiene, commitment and type of case, so you can choose the right orthodontics. A guide by Oteo Dental.',
        },
        title: 'Invisalign or braces?',
        question: 'Invisalign or braces? How to choose',
        lead: 'Both techniques move teeth effectively. The difference is how they fit your case, your daily life and your commitment.',
        answer:
          'Both Invisalign and braces correct the position of the teeth and the bite. Invisalign uses clear aligners you take out to eat and brush, but they must be worn 20 to 22 hours a day. Braces are fixed, so they do not depend on your commitment, and they are still the most common technique in children. Which suits your case best is decided by the orthodontist after studying it.',
        keyPoints: [
          'Both techniques work',
          'Invisalign aligners must be worn 20–22 hours a day',
          'Braces do not depend on your commitment',
          'Either way, you need retainers afterwards',
        ],
        sections: [
          {
            h: 'How each one works',
            blocks: [
              '<strong>Braces</strong> are small metal or aesthetic (tooth-coloured) pieces bonded to each tooth and joined by a wire. The wire applies the force that moves the teeth and is adjusted at check-ups.',
              '<strong>Invisalign</strong> uses a series of custom clear aligners. Each set moves the teeth a little and is swapped for the next one according to the plan, which you can see from start to finish.',
            ],
          },
          {
            h: 'The differences you notice day to day',
            blocks: [
              {
                list: [
                  '<strong>Looks</strong>: aligners are barely visible; aesthetic braces show less than metal ones.',
                  '<strong>Food</strong>: with Invisalign you take the aligners out to eat; with braces it is best to avoid very hard or sticky food.',
                  '<strong>Hygiene</strong>: aligners come out for brushing; with braces cleaning takes more time and care.',
                  '<strong>Commitment</strong>: aligners only work while you wear them; braces work all the time.',
                  '<strong>Discomfort</strong>: with both you feel pressure for the first days of each change or adjustment; braces can rub the cheeks at first.',
                ],
              },
            ],
          },
          {
            h: 'When braces usually suit better',
            blocks: [
              'For children, and for anyone who knows it will be hard to wear aligners for so many hours, braces are a safe choice because they do not rely on commitment. They can also be the more predictable option for some complex movements, depending on the case.',
            ],
          },
          {
            h: 'When Invisalign usually suits better',
            blocks: [
              'For adults and teenagers who want discreet orthodontics, who are happy to wear aligners consistently and who value eating and brushing without a brace. Today aligners solve many cases, including some complex ones. We check this at the <a href="{{invisalign}}">Invisalign assessment</a>.',
            ],
          },
          {
            h: 'How long does each take?',
            blocks: [
              'It depends mainly on the case rather than the technique. At the assessment we give you an estimate and, with Invisalign, you see the whole plan before you start.',
            ],
          },
          {
            h: 'Afterwards: retainers',
            blocks: [
              'Whichever technique you choose, teeth tend to drift back when treatment ends. That is why retainers, fixed or removable, are used to keep the result.',
            ],
          },
        ],
        whenToSee: {
          title: 'Book an assessment if…',
          items: [
            'Your teeth are crowded or have gaps',
            'Your bite does not fit or you chew on one side',
            'You had orthodontics before and your teeth have moved',
            'You want to know whether your case suits Invisalign',
          ],
        },
      },
    },
  },

  gEndodoncia: {
    topic: 'endodoncia',
    related: ['endodoncia', 'urgencias', 'rehabilitacion'],
    published: '2026-12-03',
    updated: '2026-12-03',
    copy: {
      es: {
        meta: {
          title: '¿Duele una endodoncia? Lo que vas a notar | Oteo Dental',
          description:
            'Con anestesia local, una endodoncia no debería doler. Qué notarás durante el tratamiento, qué molestias son normales después y cuándo llamarnos.',
        },
        title: '¿Duele una endodoncia?',
        question: '¿Duele una endodoncia?',
        lead: 'La palabra «endodoncia» asusta, pero casi siempre lo que duele es el diente antes del tratamiento, no el tratamiento.',
        answer:
          'Con anestesia local, una endodoncia no debería doler: lo habitual es notar solo presión y vibración. Después es normal tener molestias leves al masticar durante unos días, que se controlan con los analgésicos que te indiquemos. De hecho, la endodoncia es lo que quita el dolor de un diente con el nervio infectado y permite conservarlo.',
        keyPoints: [
          'Se hace con anestesia local',
          'Después, molestias leves durante unos días',
          'Quita el dolor del diente infectado',
          'Permite conservar tu propio diente',
        ],
        sections: [
          {
            h: 'Por qué se hace una endodoncia',
            blocks: [
              'Cuando la caries avanza y llega al nervio, las bacterias entran en la <strong>cámara pulpar</strong>, el interior del diente, y se extienden por los conductos de la raíz. A partir de ahí ya no se pueden eliminar con un empaste.',
              'La endodoncia limpia el diente por dentro, elimina el tejido infectado y sella los conductos. Así desaparece la infección y conservas tu propio diente en lugar de perderlo.',
            ],
          },
          {
            h: 'Qué vas a notar durante el tratamiento',
            blocks: [
              {
                list: [
                  'Primero, la anestesia local: es el único pinchazo y apenas se nota.',
                  'Mientras trabajamos notarás presión y vibración, pero no dolor.',
                  'Si en algún momento notas algo, nos lo dices y reforzamos la anestesia.',
                  'Al terminar, el diente queda sellado y protegido hasta su restauración.',
                ],
              },
              'Un diente muy inflamado puede costar más de anestesiar; en esos casos vamos poco a poco hasta que esté completamente dormido.',
            ],
          },
          {
            h: 'Después: qué es normal',
            blocks: [
              'Los primeros días es normal notar el diente sensible al masticar o al darle golpecitos. Suele mejorar en pocos días y se controla con los analgésicos o antiinflamatorios que te indiquemos.',
              {
                list: [
                  'Evita masticar fuerte con ese diente hasta que esté restaurado del todo.',
                  'Mantén tu higiene habitual, también en esa zona.',
                  'Si te hemos recetado medicación, tómala como te indicamos.',
                ],
              },
            ],
          },
          {
            h: '¿Hay que poner una corona después?',
            blocks: [
              'Un diente con endodoncia queda más frágil, sobre todo si es una muela y ha perdido mucha estructura. Muchas veces se recomienda protegerlo con una <a href="{{rehabilitacion}}">incrustación o una corona</a> para que no se fracture al masticar.',
            ],
          },
          {
            h: '¿No es mejor sacar el diente?',
            blocks: [
              'Siempre que se pueda, conservar tu propio diente es la mejor opción: sustituirlo después por un implante o un puente requiere más tratamiento. La endodoncia permite mantenerlo en boca muchos años.',
            ],
          },
        ],
        whenToSee: {
          title: 'Llámanos si…',
          items: [
            'El dolor va a más en lugar de ir a menos',
            'Aparece hinchazón en la cara o en la encía',
            'Tienes fiebre',
            'Se cae o se rompe el empaste provisional',
          ],
        },
      },
      en: {
        meta: {
          title: 'Does a root canal hurt? What you will feel | Oteo Dental',
          description:
            'With local anaesthetic, a root canal should not hurt. What you will feel during treatment, which aches are normal afterwards and when to call us.',
        },
        title: 'Does a root canal hurt?',
        question: 'Does a root canal hurt?',
        lead: 'The words “root canal” sound scary, but what hurts is almost always the tooth before treatment, not the treatment itself.',
        answer:
          'With local anaesthetic, a root canal should not hurt: most people only feel pressure and vibration. Afterwards, mild soreness when chewing for a few days is normal and is controlled with the painkillers we recommend. In fact, root canal treatment is what stops the pain of a tooth with an infected nerve and lets you keep it.',
        keyPoints: [
          'Done under local anaesthetic',
          'Mild soreness for a few days afterwards',
          'It relieves the pain of an infected tooth',
          'It lets you keep your own tooth',
        ],
        sections: [
          {
            h: 'Why a root canal is needed',
            blocks: [
              'When decay reaches the nerve, bacteria enter the <strong>pulp chamber</strong>, the inside of the tooth, and spread along the root canals. From there they can no longer be removed with a filling.',
              'Root canal treatment cleans the tooth from the inside, removes the infected tissue and seals the canals. The infection goes and you keep your own tooth instead of losing it.',
            ],
          },
          {
            h: 'What you will feel during treatment',
            blocks: [
              {
                list: [
                  'First, the local anaesthetic: the only injection, and you will barely feel it.',
                  'While we work you will feel pressure and vibration, but no pain.',
                  'If you feel anything at any point, tell us and we top up the anaesthetic.',
                  'At the end, the tooth is sealed and protected until it is restored.',
                ],
              },
              'A very inflamed tooth can be harder to numb; in that case we take it step by step until it is fully numb.',
            ],
          },
          {
            h: 'Afterwards: what is normal',
            blocks: [
              'For the first few days it is normal for the tooth to feel tender when you chew or tap it. It usually settles within days and is controlled with the painkillers or anti-inflammatories we recommend.',
              {
                list: [
                  'Avoid chewing hard on that tooth until it is fully restored.',
                  'Keep up your usual hygiene, including that area.',
                  'If we prescribed medication, take it as directed.',
                ],
              },
            ],
          },
          {
            h: 'Does it need a crown afterwards?',
            blocks: [
              'A root-treated tooth is more fragile, especially a back tooth that has lost a lot of structure. It is often best protected with an <a href="{{rehabilitacion}}">inlay or a crown</a> so it does not crack when you chew.',
            ],
          },
          {
            h: 'Isn’t it better to take the tooth out?',
            blocks: [
              'Whenever possible, keeping your own tooth is the best option: replacing it later with an implant or a bridge means more treatment. A root canal lets you keep it for many years.',
            ],
          },
        ],
        whenToSee: {
          title: 'Call us if…',
          items: [
            'The pain gets worse instead of better',
            'Your face or gum starts to swell',
            'You have a fever',
            'The temporary filling falls out or breaks',
          ],
        },
      },
    },
  },

  gNinos: {
    topic: 'odontopediatria',
    related: ['odontopediatria', 'ortodonciaInfantil', 'limpieza'],
    published: '2026-12-03',
    updated: '2026-12-03',
    copy: {
      es: {
        meta: {
          title: 'Primera visita al dentista: ¿a qué edad? | Oteo Dental',
          description:
            'La primera visita al dentista se recomienda con el primer diente o antes del primer año. Qué se hace, cómo preparar al niño y cada cuánto revisar.',
        },
        title: 'Primera visita al dentista de los niños',
        question: '¿A qué edad debe ir un niño al dentista por primera vez?',
        lead: 'Antes de lo que mucha gente piensa. Y no porque haya un problema, sino para que no lo haya.',
        answer:
          'Se recomienda que la primera visita sea cuando sale el primer diente o, como tarde, antes de cumplir un año. Es una revisión sencilla, sin tratamientos, en la que comprobamos cómo salen los dientes y os damos pautas de higiene, alimentación y flúor. Después, lo habitual es una revisión cada seis meses, según el riesgo de caries de cada niño.',
        keyPoints: [
          'Primera visita: con el primer diente o antes del año',
          'Es una revisión sencilla, sin tratamientos',
          'Pasta con flúor desde el primer diente',
          'Revisiones cada seis meses, según el riesgo',
        ],
        sections: [
          {
            h: 'Por qué tan pronto',
            blocks: [
              'La caries puede aparecer en cuanto salen los dientes, sobre todo si el niño se duerme con el biberón o toma bebidas azucaradas a menudo: es la llamada caries del biberón. Una primera visita temprana sirve para prevenirla.',
              'También ayuda a que el niño se acostumbre a la consulta en una visita tranquila, sin dolor y sin prisas, y a que vosotros resolváis vuestras dudas sobre el chupete, el biberón o el cepillado.',
            ],
          },
          {
            h: 'Qué se hace en la primera visita',
            blocks: [
              {
                list: [
                  'Revisamos la boca, la salida de los dientes y las encías, muchas veces con el niño en brazos de su madre o su padre.',
                  'Valoramos su riesgo de caries según la higiene y la alimentación.',
                  'Os enseñamos a cepillarle los dientes y qué cantidad de pasta usar.',
                  'Hablamos de hábitos como el chupete, el biberón o chuparse el dedo.',
                ],
              },
            ],
          },
          {
            h: 'Higiene en casa según la edad',
            blocks: [
              {
                list: [
                  '<strong>Desde el primer diente</strong>: cepillo infantil suave y pasta con flúor (1.000 ppm) en la cantidad de un grano de arroz.',
                  '<strong>A partir de los 3 años</strong>: pasta con flúor (1.000–1.450 ppm) en la cantidad de un guisante.',
                  '<strong>Hasta que tenga soltura</strong>, hacia los 7 u 8 años, un adulto debe repasar el cepillado, sobre todo el de la noche.',
                ],
              },
              'Lo que no conviene es mojar el chupete en azúcar ni dejar que se duerma con un biberón de leche o de zumo.',
            ],
          },
          {
            h: 'Cómo preparar al niño',
            blocks: [
              {
                list: [
                  'Habla de la visita con naturalidad, sin palabras como «pinchazo» o «dolor».',
                  'Elige una hora en la que no esté cansado ni tenga hambre.',
                  'Si tiene hermanos mayores, puede acompañarlos antes a una revisión.',
                  'Que te vea ir a tus revisiones: los niños aprenden de lo que ven.',
                ],
              },
            ],
          },
          {
            h: 'Cada cuánto, después',
            blocks: [
              'Lo habitual es una revisión cada seis meses; si el riesgo de caries es bajo pueden espaciarse y, si es alto, conviene acercarlas. Hacia los 6 o 7 años se recomienda, además, una primera <a href="{{ortodonciaInfantil}}">valoración de ortodoncia</a>.',
            ],
          },
        ],
        whenToSee: {
          title: 'No esperes a la revisión si…',
          items: [
            'Ves manchas blancas o marrones en sus dientes',
            'Le duele un diente o no quiere masticar por un lado',
            'Se ha dado un golpe en la boca',
            'Sigue con el chupete o chupándose el dedo más allá de los 2 o 3 años',
          ],
        },
      },
      en: {
        meta: {
          title: 'A child’s first dental visit: at what age? | Oteo Dental',
          description:
            'A child’s first dental visit is recommended when the first tooth appears or before their first birthday. What happens, how to prepare them and how often to go.',
        },
        title: 'A child’s first dental visit',
        question: 'At what age should a child first see the dentist?',
        lead: 'Earlier than many people think. Not because there is a problem, but so that there isn’t one.',
        answer:
          'The first visit is recommended when the first tooth comes through or, at the latest, before the first birthday. It is a simple check-up, with no treatment, where we see how the teeth are coming through and give you advice on hygiene, diet and fluoride. After that, a check-up every six months is usual, depending on each child’s risk of decay.',
        keyPoints: [
          'First visit: with the first tooth or before age one',
          'A simple check-up, with no treatment',
          'Fluoride toothpaste from the first tooth',
          'Check-ups every six months, depending on risk',
        ],
        sections: [
          {
            h: 'Why so early',
            blocks: [
              'Tooth decay can start as soon as the teeth come through, especially if a child falls asleep with a bottle or often has sugary drinks: so-called bottle decay. An early first visit helps prevent it.',
              'It also helps the child get used to the surgery during a calm visit, with no pain and no rush, and lets you ask about dummies, bottles or brushing.',
            ],
          },
          {
            h: 'What happens at the first visit',
            blocks: [
              {
                list: [
                  'We check the mouth, the teeth coming through and the gums, often with the child on mum’s or dad’s lap.',
                  'We assess their risk of decay from their hygiene and diet.',
                  'We show you how to brush their teeth and how much toothpaste to use.',
                  'We talk about habits such as dummies, bottles or thumb sucking.',
                ],
              },
            ],
          },
          {
            h: 'Brushing at home, by age',
            blocks: [
              {
                list: [
                  '<strong>From the first tooth</strong>: a soft children’s brush and fluoride toothpaste (1,000 ppm), a smear the size of a grain of rice.',
                  '<strong>From age 3</strong>: fluoride toothpaste (1,000–1,450 ppm), a pea-sized amount.',
                  '<strong>Until they can do it well</strong>, around 7 or 8, an adult should go over their brushing, especially at night.',
                ],
              },
              'What to avoid: dipping the dummy in sugar or letting them fall asleep with a bottle of milk or juice.',
            ],
          },
          {
            h: 'How to prepare your child',
            blocks: [
              {
                list: [
                  'Talk about the visit naturally, without words like “injection” or “pain”.',
                  'Choose a time when they are not tired or hungry.',
                  'If they have older siblings, they can come along to one of their check-ups first.',
                  'Let them see you going to your own check-ups: children learn from what they see.',
                ],
              },
            ],
          },
          {
            h: 'How often afterwards',
            blocks: [
              'A check-up every six months is usual; with a low risk of decay they can be spaced out and with a high risk they should be closer together. Around the age of 6 or 7 a first <a href="{{ortodonciaInfantil}}">orthodontic assessment</a> is also recommended.',
            ],
          },
        ],
        whenToSee: {
          title: 'Don’t wait for the check-up if…',
          items: [
            'You see white or brown spots on their teeth',
            'A tooth hurts or they avoid chewing on one side',
            'They have had a knock to the mouth',
            'They still use a dummy or suck their thumb beyond the age of 2 or 3',
          ],
        },
      },
    },
  },

  gEncias: {
    topic: 'periodoncia',
    related: ['periodoncia', 'limpieza', 'implantes'],
    published: '2026-12-03',
    updated: '2026-12-03',
    copy: {
      es: {
        meta: {
          title: '¿Por qué sangran las encías? Causas y qué hacer | Oteo Dental',
          description:
            'Que sangren las encías no es normal: suele ser gingivitis, reversible con una limpieza y buena higiene. Otras causas, qué hacer en casa y cuándo pedir cita.',
        },
        title: '¿Por qué sangran las encías?',
        question: '¿Por qué sangran las encías?',
        lead: 'Es muy frecuente, y por eso mucha gente lo considera normal. No lo es: una encía sana no sangra al cepillarla.',
        answer:
          'En la mayoría de los casos, las encías sangran por gingivitis: la inflamación que provoca la placa acumulada junto a la encía. Es reversible con una limpieza profesional y una buena higiene en casa. Si no se trata, puede avanzar a periodontitis, que destruye el hueso que sujeta los dientes. No dejes de cepillarte y pide una revisión.',
        keyPoints: [
          'La causa más frecuente es la gingivitis',
          'La gingivitis es reversible',
          'Si avanza, puede convertirse en periodontitis',
          'No dejes de cepillar la zona que sangra',
        ],
        sections: [
          {
            h: 'La causa más frecuente: la gingivitis',
            blocks: [
              'La placa bacteriana que se queda junto a la encía la irrita: se inflama, enrojece y sangra al cepillarte o al usar la seda dental. Si la placa se mineraliza forma sarro, que ya no sale con el cepillo y mantiene la inflamación.',
              'En esta fase el problema está solo en la encía y es <strong>reversible</strong>: con una <a href="{{limpieza}}">limpieza dental</a> y una buena higiene, la encía vuelve a estar sana en pocas semanas.',
            ],
          },
          {
            h: 'Otras causas posibles',
            blocks: [
              {
                list: [
                  '<strong>Cepillarte con demasiada fuerza</strong> o con un cepillo duro.',
                  '<strong>El embarazo</strong>: los cambios hormonales hacen la encía más sensible.',
                  '<strong>Algunos medicamentos</strong>, como los anticoagulantes.',
                  '<strong>La diabetes</strong>, sobre todo si no está bien controlada.',
                  '<strong>El tabaco</strong>: ojo, porque reduce el sangrado y puede ocultar una enfermedad de las encías.',
                ],
              },
              'Si el sangrado es abundante, aparece sin motivo o va acompañado de moratones u otros síntomas, consulta también con tu médico.',
            ],
          },
          {
            h: 'Gingivitis y periodontitis: la diferencia',
            blocks: [
              'Cuando la inflamación se mantiene, el sarro baja por debajo de la encía y se forman <strong>bolsas</strong> donde las bacterias atacan el hueso que sujeta el diente. Es la periodontitis.',
              {
                list: [
                  '<strong>Gingivitis</strong>: encía inflamada que sangra. Reversible con limpieza e higiene.',
                  '<strong>Periodontitis</strong>: además, pérdida de hueso, encías retraídas y, con el tiempo, dientes que se mueven. Se trata con <a href="{{periodoncia}}">curetaje y mantenimiento</a>, y el hueso perdido no se recupera solo.',
                ],
              },
            ],
          },
          {
            h: 'Qué hacer en casa',
            blocks: [
              {
                list: [
                  'No dejes de cepillar la zona que sangra: es justo donde hay placa.',
                  'Usa un cepillo suave y cepíllate al menos dos veces al día.',
                  'Limpia entre los dientes con seda dental o cepillos interdentales.',
                  'Si en una o dos semanas sigue sangrando, pide una revisión.',
                ],
              },
            ],
          },
          {
            h: 'Qué hacemos en la clínica',
            blocks: [
              'Revisamos tus encías y, si hace falta, medimos la profundidad de las bolsas con un sondaje periodontal. Si es una gingivitis, una limpieza profesional suele bastar; si hay periodontitis, te proponemos el tratamiento y un plan de mantenimiento.',
            ],
          },
        ],
        whenToSee: {
          title: 'Pide cita si…',
          items: [
            'Las encías te sangran desde hace más de una o dos semanas',
            'Notas las encías retraídas o los dientes más largos',
            'Algún diente se mueve',
            'Tienes mal aliento o mal sabor que no se va',
          ],
        },
      },
      en: {
        meta: {
          title: 'Why do my gums bleed? Causes and what to do | Oteo Dental',
          description:
            'Bleeding gums are not normal: usually it is gingivitis, reversible with a cleaning and good hygiene. Other causes, what to do at home and when to book.',
        },
        title: 'Why do gums bleed?',
        question: 'Why do my gums bleed?',
        lead: 'It is very common, which is why many people think it is normal. It isn’t: healthy gums do not bleed when you brush them.',
        answer:
          'In most cases, gums bleed because of gingivitis: inflammation caused by plaque building up along the gum line. It is reversible with a professional cleaning and good hygiene at home. Left untreated, it can progress to periodontitis, which destroys the bone that holds the teeth. Keep brushing and book a check-up.',
        keyPoints: [
          'The most common cause is gingivitis',
          'Gingivitis is reversible',
          'If it progresses, it can become periodontitis',
          'Keep brushing the area that bleeds',
        ],
        sections: [
          {
            h: 'The most common cause: gingivitis',
            blocks: [
              'Plaque left along the gum line irritates it: the gum swells, reddens and bleeds when you brush or floss. If plaque hardens it forms tartar, which no longer comes off with a toothbrush and keeps the inflammation going.',
              'At this stage the problem is only in the gum and it is <strong>reversible</strong>: with a <a href="{{limpieza}}">dental cleaning</a> and good hygiene, the gum is healthy again within a few weeks.',
            ],
          },
          {
            h: 'Other possible causes',
            blocks: [
              {
                list: [
                  '<strong>Brushing too hard</strong> or with a hard brush.',
                  '<strong>Pregnancy</strong>: hormonal changes make the gums more sensitive.',
                  '<strong>Some medicines</strong>, such as blood thinners.',
                  '<strong>Diabetes</strong>, especially if it is not well controlled.',
                  '<strong>Smoking</strong>: careful, because it reduces bleeding and can hide gum disease.',
                ],
              },
              'If the bleeding is heavy, happens for no reason or comes with bruising or other symptoms, see your doctor too.',
            ],
          },
          {
            h: 'Gingivitis and periodontitis: the difference',
            blocks: [
              'When the inflammation persists, tartar spreads below the gum and <strong>pockets</strong> form where bacteria attack the bone that holds the tooth. That is periodontitis.',
              {
                list: [
                  '<strong>Gingivitis</strong>: inflamed gums that bleed. Reversible with cleaning and hygiene.',
                  '<strong>Periodontitis</strong>: also bone loss, receding gums and, over time, loose teeth. It is treated with <a href="{{periodoncia}}">deep cleaning and maintenance</a>, and lost bone does not grow back on its own.',
                ],
              },
            ],
          },
          {
            h: 'What to do at home',
            blocks: [
              {
                list: [
                  'Keep brushing the area that bleeds: that is exactly where the plaque is.',
                  'Use a soft brush and brush at least twice a day.',
                  'Clean between your teeth with floss or interdental brushes.',
                  'If it still bleeds after one or two weeks, book a check-up.',
                ],
              },
            ],
          },
          {
            h: 'What we do at the clinic',
            blocks: [
              'We check your gums and, if needed, measure the depth of the pockets with periodontal probing. If it is gingivitis, a professional cleaning is usually enough; if there is periodontitis, we propose treatment and a maintenance plan.',
            ],
          },
        ],
        whenToSee: {
          title: 'Book a visit if…',
          items: [
            'Your gums have been bleeding for more than one or two weeks',
            'Your gums look receded or your teeth look longer',
            'A tooth feels loose',
            'You have bad breath or a bad taste that won’t go away',
          ],
        },
      },
    },
  },

  gMuelas: {
    topic: 'muelas',
    related: ['muelas', 'cirugia', 'urgencias'],
    published: '2026-12-03',
    updated: '2026-12-03',
    copy: {
      es: {
        meta: {
          title: '¿Hay que quitar las muelas del juicio? | Oteo Dental',
          description:
            'No siempre hay que quitar las muelas del juicio. Cuándo conviene extraerlas, cuándo pueden quedarse y cómo es la recuperación. Guía de Oteo Dental, Alcorcón.',
        },
        title: '¿Hay que quitar las muelas del juicio?',
        question: '¿Hay que quitar siempre las muelas del juicio?',
        lead: 'No. Muchas personas las conservan toda la vida sin problemas. Se quitan cuando dan guerra o cuando es muy probable que la den.',
        answer:
          'No siempre. Si las muelas del juicio han salido bien, encajan en la mordida y se pueden limpiar, pueden quedarse con revisiones periódicas. Se recomienda extraerlas cuando causan infecciones repetidas, caries, daño en la muela de al lado, quistes u otros problemas. La decisión se toma después de una exploración y una radiografía panorámica.',
        keyPoints: [
          'No siempre hay que quitarlas',
          'La radiografía panorámica ayuda a decidir',
          'Se extraen con anestesia local',
          'La inflamación suele durar unos días',
        ],
        sections: [
          {
            h: 'Por qué dan problemas',
            blocks: [
              'Son las últimas muelas en salir, normalmente entre los 17 y los 25 años, y muchas veces no les queda sitio. Entonces se quedan dentro del hueso o salen a medias (<strong>incluidas o semiincluidas</strong>), torcidas o tumbadas contra la muela de al lado.',
            ],
          },
          {
            h: 'Cuándo se recomienda quitarlas',
            blocks: [
              {
                list: [
                  '<strong>Pericoronaritis repetida</strong>: la encía que las cubre se inflama y se infecta una y otra vez.',
                  '<strong>Caries</strong> en la muela del juicio o en la de al lado, que no se pueden limpiar bien.',
                  '<strong>Daño en la segunda muela</strong>, al empujarla o desgastar su raíz.',
                  '<strong>Quistes</strong> u otras lesiones alrededor de la muela incluida.',
                  '<strong>Problemas de encía</strong> en esa zona que no se resuelven.',
                  'En algunos casos, por motivos de <strong>ortodoncia</strong> o antes de otros tratamientos.',
                ],
              },
            ],
          },
          {
            h: 'Cuándo pueden quedarse',
            blocks: [
              'Si han salido del todo, están en buena posición, muerden con la muela de enfrente y puedes cepillarlas bien, no hay motivo para quitarlas: basta con vigilarlas en las revisiones.',
              'Si están incluidas pero no dan ningún problema, también se puede optar por vigilarlas con radiografías periódicas. Lo valoramos contigo según tu edad y su posición.',
            ],
          },
          {
            h: 'Cómo se decide',
            blocks: [
              'Con la exploración y una <strong>radiografía panorámica</strong>, que muestra todas las muelas, su posición, sus raíces y su relación con el nervio de la mandíbula. Si hace falta más detalle, podemos pedir otras pruebas.',
            ],
          },
          {
            h: 'La extracción y la recuperación',
            blocks: [
              'Se hace con anestesia local, así que no notarás dolor, solo presión. Después es normal tener inflamación y molestias durante unos días, que suelen llegar a su máximo hacia el segundo o tercer día.',
              {
                list: [
                  'Aplica frío por fuera, a ratos, durante las primeras horas.',
                  'Come blando y templado los primeros días.',
                  'No hagas enjuagues fuertes ni escupas en las primeras 24 horas, para no mover el coágulo.',
                  'No fumes: retrasa la cicatrización y aumenta el riesgo de alveolitis seca.',
                  'Toma la medicación que te indiquemos.',
                ],
              },
            ],
          },
        ],
        whenToSee: {
          title: 'Pide cita si…',
          items: [
            'Te duele o se inflama la encía detrás de la última muela',
            'Notas mal sabor o supuración en esa zona',
            'Te cuesta abrir la boca',
            'Tienes fiebre o la cara hinchada',
          ],
        },
      },
      en: {
        meta: {
          title: 'Do wisdom teeth have to come out? | Oteo Dental',
          description:
            'Wisdom teeth don’t always have to come out. When removal is advised, when they can stay and what recovery is like. A guide by Oteo Dental, Alcorcón.',
        },
        title: 'Do wisdom teeth have to come out?',
        question: 'Do wisdom teeth always have to come out?',
        lead: 'No. Many people keep them for life without trouble. They come out when they cause problems, or when problems are very likely.',
        answer:
          'Not always. If wisdom teeth have come through well, fit the bite and can be cleaned, they can stay with regular check-ups. Removal is advised when they cause repeated infections, decay, damage to the tooth next to them, cysts or other problems. The decision is made after an examination and a panoramic X-ray.',
        keyPoints: [
          'They don’t always need removing',
          'A panoramic X-ray helps decide',
          'Removed under local anaesthetic',
          'Swelling usually lasts a few days',
        ],
        sections: [
          {
            h: 'Why they cause problems',
            blocks: [
              'They are the last teeth to come through, usually between 17 and 25, and often there is no room for them. They then stay inside the bone or come through only partly (<strong>impacted or partially impacted</strong>), tilted or lying against the tooth next to them.',
            ],
          },
          {
            h: 'When removal is advised',
            blocks: [
              {
                list: [
                  '<strong>Repeated pericoronitis</strong>: the gum over the tooth gets inflamed and infected again and again.',
                  '<strong>Decay</strong> in the wisdom tooth or the one next to it, which cannot be cleaned properly.',
                  '<strong>Damage to the second molar</strong>, by pushing against it or wearing its root.',
                  '<strong>Cysts</strong> or other lesions around an impacted tooth.',
                  '<strong>Gum problems</strong> in that area that don’t clear up.',
                  'In some cases, for <strong>orthodontic</strong> reasons or before other treatment.',
                ],
              },
            ],
          },
          {
            h: 'When they can stay',
            blocks: [
              'If they have fully come through, sit in a good position, bite against the opposite tooth and you can brush them well, there is no reason to remove them: keeping an eye on them at check-ups is enough.',
              'If they are impacted but cause no trouble, monitoring them with periodic X-rays is also an option. We weigh it up with you depending on your age and their position.',
            ],
          },
          {
            h: 'How the decision is made',
            blocks: [
              'With an examination and a <strong>panoramic X-ray</strong>, which shows all the teeth, their position, their roots and how close they are to the nerve in the jaw. If more detail is needed, we can request further tests.',
            ],
          },
          {
            h: 'Removal and recovery',
            blocks: [
              'It is done under local anaesthetic, so you will feel pressure but no pain. Afterwards, swelling and soreness for a few days are normal, usually peaking around the second or third day.',
              {
                list: [
                  'Apply cold on the outside, on and off, for the first few hours.',
                  'Eat soft, lukewarm food for the first few days.',
                  'Don’t rinse hard or spit for the first 24 hours, so the clot stays in place.',
                  'Don’t smoke: it slows healing and raises the risk of dry socket.',
                  'Take the medication we recommend.',
                ],
              },
            ],
          },
        ],
        whenToSee: {
          title: 'Book a visit if…',
          items: [
            'The gum behind your last tooth hurts or swells',
            'You notice a bad taste or discharge in that area',
            'You find it hard to open your mouth',
            'You have a fever or a swollen face',
          ],
        },
      },
    },
  },
};
