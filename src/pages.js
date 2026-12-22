import { services } from './components/serviceData';
import { overview } from './components/ServicePage';

const management = {
  path: '/verwaltungen',
  title: 'Lüftungsreinigung im Mehrfamilienhaus',
  seo: 'Lüftungsreinigung im Mehrfamilienhaus für Verwaltungen',
  text: 'Wir koordinieren die Lüftungsreinigung im Mehrfamilienhaus mit Verwaltung, Hauswartung und Bewohnenden.',
  intro: 'In einer Wohnüberbauung müssen die Arbeiten an der zentralen Anlage, den Steigleitungen und in den einzelnen Wohnungen aufeinander abgestimmt sein. Wir übernehmen die Terminplanung für Ihre Liegenschaft in Luzern und der Zentralschweiz.',
  steps: [
    ['Liegenschaft besichtigen', 'Wir klären mit der Hauswartung, welche Wohnungen an derselben Steigleitung liegen, wo sich Revisionsöffnungen befinden und welche Bereiche zugänglich sind.'],
    ['Wohnungstermine koordinieren', 'Sie erhalten einen Terminplan pro Hauseingang. Nach Absprache informieren wir die Bewohnenden über das Zeitfenster und die benötigten Zugänge.'],
    ['Reinigung dokumentieren', 'Wir reinigen die vereinbarten Anlagenabschnitte und halten fest, welche Wohnungen wir erreicht haben und wo ein weiterer Termin nötig ist.'],
  ],
  question: 'Welche Angaben braucht die Verwaltung für eine Offerte?',
  answer: 'Nennen Sie uns die Objektadresse, die Anzahl der Hauseingänge und Wohnungen sowie die Art der Lüftung. Pläne und frühere Reinigungsberichte helfen uns, den Aufwand für die gemeinsamen Leitungen einzuschätzen.',
};

export const origin = 'https://ventpro.ch';
export const pages = [
  {
    path: '/',
    title: 'Lüftungsreinigung Luzern & Zentralschweiz | Ventpro GmbH',
    description: 'Lüftungsreinigung in Luzern und der Zentralschweiz. Die Ventpro GmbH reinigt Lüftungsanlagen und Lüftungsleitungen und führt Hygieneinspektionen durch.',
  },
  ...[overview, ...services, management].map(service => ({
    path: service.path,
    title: service.seo + ' | Ventpro GmbH',
    description: service.text + ' Ventpro GmbH aus Horw bei Luzern.',
    preview: service.image ? service.path.slice(1) : 'ventpro',
    service,
  })),
  {
    path: '/referenzen',
    title: 'Referenzprojekte und Lüftungsreinigung im Vergleich | Ventpro GmbH',
    description: 'Ventpro zeigt Beispiele aus der Lüftungsreinigung. Vergleichen Sie Lüftungsanschluss und Leitung vor und nach der Reinigung anhand unserer Originalaufnahmen.',
  },
  {
    path: '/ueber-uns',
    title: 'Über uns | Ventpro GmbH in Horw bei Luzern',
    description: 'Lernen Sie Patrick Horat und Joël Bachmann kennen. Die Ventpro GmbH in Horw verbindet Planung, Montage und Service für professionelle Lüftungshygiene.',
  },
  {
    path: '/kontakt',
    title: 'Kontakt und Offerte für Lüftungsreinigung | Ventpro GmbH',
    description: 'Fordern Sie eine unverbindliche Offerte für Ihre Lüftungsreinigung oder Hygieneinspektion an. Ventpro GmbH in Horw, Telefon 078 331 61 01.',
  },
  {
    path: '/datenschutz',
    title: 'Datenschutzerklärung | Ventpro GmbH',
    description: 'Wie die Ventpro GmbH Personendaten beim Besuch der Website und bei Offertanfragen bearbeitet und wie Sie uns dazu erreichen.',
  },
];
