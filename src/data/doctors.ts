/**
 * Profile pages of the dentists (/nuestro-equipo/<name>/): what each one
 * treats, where they studied and their biography. Only facts published by
 * the clinic (degrees, masters, areas of work, mottos); the collegiate number
 * is shown once the clinic provides it.
 */
import type { RouteKey, Lang } from '../i18n/routes';
import type { DoctorId } from './team';

type Profile = {
  metaTitle: string;
  metaDescription: string;
  /** Short line under the name in the hero, and the hero subtitle. */
  focus: string;
  subtitle: string;
  /** Self-contained answer to "who is Dr X?" for the "In short" block. */
  summary: string;
  bio: string[];
};

export const DOCTOR_INFO: Record<
  DoctorId,
  {
    /** Pages this dentist is in charge of, in the order they are listed. */
    treatments: RouteKey[];
    alumni: string[];
    /** Collegiate number at the Colegio de Dentistas (COEM), once confirmed by the clinic. */
    collegiateNumber?: string;
    profile: Record<Lang, Profile>;
  }
> = {
  alvaro: {
    treatments: ['estetica', 'blanqueamiento', 'carillas', 'implantes', 'periodoncia', 'limpieza', 'cirugia', 'muelas'],
    alumni: ['Universidad Europea de Madrid', 'Universidad Complutense de Madrid', 'Universidad de León'],
    profile: {
      es: {
        metaTitle: 'Dr. Álvaro Oteo, dentista en Alcorcón | Oteo Dental',
        metaDescription:
          'Dr. Álvaro Oteo Zaccagnini, odontólogo en Alcorcón: Máster en Odontología Estética (UCM) y en Cirugía, Periodoncia e Implantología. Estética e implantes.',
        focus: 'Estética, cirugía, periodoncia e implantes',
        subtitle:
          'Está al frente de Oteo Dental y se dedica a la estética dental, la cirugía oral, la periodoncia y los implantes. Además, enseña lo que hace en la Universidad Complutense de Madrid.',
        summary:
          'El Dr. Álvaro Oteo Zaccagnini es odontólogo y está al frente de Oteo Dental, en San José de Valderas (Alcorcón). Licenciado por la Universidad Europea de Madrid, es Máster en Odontología Estética (Universidad Complutense) y en Cirugía, Periodoncia e Implantología (Universidad de León), y profesor del Máster en Odontología Estética de la Complutense.',
        bio: [
          'El Dr. Álvaro Oteo Zaccagnini es licenciado en Odontología por la Universidad Europea de Madrid. Se formó después en dos másteres: Odontología Estética en la Universidad Complutense de Madrid y Cirugía, Periodoncia e Implantología en la Universidad de León.',
          'Hoy está al frente de la clínica que el Dr. Jesús Oteo Calatayud abrió en San José de Valderas hace más de 35 años. Se ocupa de la estética dental (blanqueamiento, carillas, Digital Smile Design), de la salud de las encías, de la cirugía oral, incluidas las muelas del juicio, y de la colocación de implantes.',
          'Compagina la consulta con la docencia: es profesor del Máster en Odontología Estética de la Universidad Complutense de Madrid.',
        ],
      },
      en: {
        metaTitle: 'Dr Álvaro Oteo, dentist in Alcorcón | Oteo Dental',
        metaDescription:
          'Dr Álvaro Oteo Zaccagnini, dentist in Alcorcón (Madrid) with master’s degrees in Aesthetic Dentistry and in Surgery, Periodontics and Implantology.',
        focus: 'Aesthetics, surgery, periodontics and implants',
        subtitle:
          'He leads Oteo Dental and works in cosmetic dentistry, oral surgery, periodontics and implants. He also teaches at the Complutense University of Madrid.',
        summary:
          'Dr Álvaro Oteo Zaccagnini is a dentist and leads Oteo Dental in San José de Valderas, Alcorcón (Madrid). A graduate of the Universidad Europea de Madrid, he holds master’s degrees in Aesthetic Dentistry (Complutense University) and in Surgery, Periodontics and Implantology (University of León), and lectures on the Complutense’s Master’s in Aesthetic Dentistry.',
        bio: [
          'Dr Álvaro Oteo Zaccagnini graduated in Dentistry from the Universidad Europea de Madrid. He then completed two master’s degrees: Aesthetic Dentistry at the Complutense University of Madrid and Surgery, Periodontics and Implantology at the University of León.',
          'Today he leads the clinic Dr Jesús Oteo Calatayud opened in San José de Valderas more than 35 years ago. He looks after cosmetic dentistry (whitening, veneers, Digital Smile Design), gum health, oral surgery including wisdom teeth, and implant placement.',
          'Alongside his clinical work he teaches: he is a lecturer on the Master’s in Aesthetic Dentistry at the Complutense University of Madrid.',
        ],
      },
    },
  },
  marta: {
    treatments: ['ortodoncia', 'invisalign', 'ortodonciaInfantil', 'odontopediatria'],
    alumni: ['Universidad Europea de Madrid', 'Universidad Complutense de Madrid'],
    profile: {
      es: {
        metaTitle: 'Dra. Marta Oteo, ortodoncista en Alcorcón | Oteo Dental',
        metaDescription:
          'Dra. Marta Oteo Zaccagnini: ortodoncista en Alcorcón, Máster en Ortodoncia (UCM) y con acreditación Invisalign. Ortodoncia para niños, adolescentes y adultos.',
        focus: 'Ortodoncia e Invisalign',
        subtitle:
          'Se dedica a la ortodoncia de niños, adolescentes y adultos, con brackets metálicos o estéticos y con alineadores transparentes Invisalign.',
        summary:
          'La Dra. Marta Oteo Zaccagnini es la ortodoncista de Oteo Dental, en San José de Valderas (Alcorcón). Licenciada en Odontología por la Universidad Europea de Madrid, es Máster en Ortodoncia por la Universidad Complutense de Madrid y tiene la acreditación Invisalign. Trata a niños, adolescentes y adultos.',
        bio: [
          'La Dra. Marta Oteo Zaccagnini es licenciada en Odontología por la Universidad Europea de Madrid y Máster en Ortodoncia por la Universidad Complutense de Madrid. Cuenta además con la acreditación Invisalign.',
          'En Oteo Dental lleva todos los tratamientos de ortodoncia: brackets metálicos y estéticos, alineadores Invisalign y la valoración de ortodoncia infantil, en la que sigue el crecimiento de los niños para actuar en el momento oportuno.',
          'Antes de empezar, cada paciente ve su plan de tratamiento, desde la posición inicial de los dientes hasta la final.',
        ],
      },
      en: {
        metaTitle: 'Dr Marta Oteo, orthodontist in Alcorcón | Oteo Dental',
        metaDescription:
          'Dr Marta Oteo Zaccagnini, orthodontist in Alcorcón (Madrid): Master’s in Orthodontics (Complutense) and Invisalign accredited. Braces and aligners.',
        focus: 'Orthodontics and Invisalign',
        subtitle: 'She treats children, teenagers and adults with metal or aesthetic braces and with Invisalign clear aligners.',
        summary:
          'Dr Marta Oteo Zaccagnini is the orthodontist at Oteo Dental in San José de Valderas, Alcorcón (Madrid). A Dentistry graduate of the Universidad Europea de Madrid, she holds a Master’s in Orthodontics from the Complutense University of Madrid and is Invisalign accredited. She treats children, teenagers and adults.',
        bio: [
          'Dr Marta Oteo Zaccagnini graduated in Dentistry from the Universidad Europea de Madrid and holds a Master’s in Orthodontics from the Complutense University of Madrid. She is also Invisalign accredited.',
          'At Oteo Dental she runs every orthodontic treatment: metal and aesthetic braces, Invisalign aligners and the children’s orthodontic assessment, where she follows a child’s growth to step in at the right moment.',
          'Before starting, every patient sees their treatment plan, from where the teeth are now to where they will end up.',
        ],
      },
    },
  },
  beatriz: {
    treatments: ['endodoncia', 'rehabilitacion', 'protesis', 'ferula', 'implantes', 'urgencias'],
    alumni: ['Universidad CEU', 'Universidad Complutense de Madrid'],
    profile: {
      es: {
        metaTitle: 'Dra. Beatriz Oteo, dentista en Alcorcón | Oteo Dental',
        metaDescription:
          'Dra. Beatriz Oteo Zaccagnini, odontóloga en Alcorcón: Máster en Endodoncia y en Implanto-prótesis (UCM). Endodoncias, coronas y prótesis sobre implantes.',
        focus: 'Endodoncia e implanto-prótesis',
        subtitle:
          'Su terreno es salvar y reponer dientes: la endodoncia, para conservar tu propio diente, y la implanto-prótesis, para devolverte las piezas que has perdido.',
        summary:
          'La Dra. Beatriz Oteo Zaccagnini es odontóloga en Oteo Dental, en San José de Valderas (Alcorcón). Licenciada por la Universidad CEU, es Máster en Endodoncia y en Implanto-prótesis por la Universidad Complutense de Madrid. Se ocupa de las endodoncias, las coronas y las prótesis, también sobre implantes.',
        bio: [
          'La Dra. Beatriz Oteo Zaccagnini es licenciada en Odontología por la Universidad CEU y tiene dos másteres por la Universidad Complutense de Madrid: Implanto-prótesis y Endodoncia.',
          'En Oteo Dental se ocupa de la endodoncia, para conservar tu diente cuando la caries llega al nervio, y de la rehabilitación oral: coronas, incrustaciones y prótesis, también las que van sobre implantes.',
          'Su lema lo resume: si te duele una muela, cuenta con ella. Su formación en endodoncia permite, muchas veces, salvar el diente antes de restaurarlo.',
        ],
      },
      en: {
        metaTitle: 'Dr Beatriz Oteo, dentist in Alcorcón | Oteo Dental',
        metaDescription:
          'Dr Beatriz Oteo Zaccagnini, dentist in Alcorcón (Madrid): master’s degrees in Endodontics and Implant Prosthodontics. Root canals, crowns, dentures.',
        focus: 'Endodontics and implant prosthodontics',
        subtitle:
          'Her field is saving and replacing teeth: root canal treatment to keep your own tooth, and implant prosthodontics to give you back the teeth you have lost.',
        summary:
          'Dr Beatriz Oteo Zaccagnini is a dentist at Oteo Dental in San José de Valderas, Alcorcón (Madrid). A graduate of CEU University, she holds master’s degrees in Endodontics and in Implant Prosthodontics from the Complutense University of Madrid. She looks after root canal treatment, crowns and dentures, including those on implants.',
        bio: [
          'Dr Beatriz Oteo Zaccagnini graduated in Dentistry from CEU University and holds two master’s degrees from the Complutense University of Madrid: Implant Prosthodontics and Endodontics.',
          'At Oteo Dental she looks after root canal treatment, to keep your tooth when decay reaches the nerve, and oral rehabilitation: crowns, inlays and dentures, including those fixed on implants.',
          'Her motto sums it up: if a tooth hurts, count on her. Her training in endodontics often means the tooth can be saved before it is restored.',
        ],
      },
    },
  },
};
