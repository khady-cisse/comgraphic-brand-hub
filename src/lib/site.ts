import s1 from "@/assets/s1-cartes.jpg";
import s2 from "@/assets/s2-baches.jpg";
import s3 from "@/assets/s3-textile.jpg";
import s4 from "@/assets/s4-identite.jpg";
import s5 from "@/assets/s5-affiches.jpg";
import s6 from "@/assets/s6-salon.jpg";

export const CONTACT = {
  address: "Camberene, Dakar – Sénégal",
  email: "gsddakar@gmail.com",
  phone: "+221 77 640 42 61",
  phoneHref: "tel:+221776404261",
  whatsapp: "https://wa.me/221776404261",
};

export type Service = {
  slug: string;
  title: string;
  short: string;
  long: string;
  usages: string[];
  publics: string;
  image: string;
  alt: string;
};

export const SERVICES: Service[] = [
  {
    slug: "cartes-brochures",
    title: "Cartes de visite & brochures",
    short:
      "Des supports imprimés qui présentent votre activité avec sérieux : cartes de visite, brochures commerciales, dépliants et documents de présentation.",
    long:
      "Votre carte de visite et vos brochures sont souvent le premier contact physique avec vos clients. Nous concevons et imprimons des documents soignés, avec un choix de papiers, de finitions et de formats adaptés à votre image.",
    usages: ["Cartes de visite", "Brochures commerciales", "Dépliants", "Plaquettes de présentation"],
    publics: "Entreprises, indépendants, associations et organisations.",
    image: s1,
    alt: "Cartes de visite et brochures imprimées aux tons bleu et magenta",
  },
  {
    slug: "baches-panneaux",
    title: "Bâches & panneaux publicitaires",
    short:
      "Des supports grand format pour être vu de loin : façades, campagnes promotionnelles, chantiers et événements, en intérieur comme en extérieur.",
    long:
      "Le grand format donne à votre message une présence immédiate dans la rue. Nous préparons vos fichiers, imprimons sur des matériaux résistants et vous conseillons sur le format le plus adapté à votre emplacement.",
    usages: ["Bâches de façade", "Panneaux publicitaires", "Banderoles d’événement", "Signalétique extérieure"],
    publics: "Commerces, entreprises, organisateurs d’événements.",
    image: s2,
    alt: "Grande bâche publicitaire colorée installée sur la façade d’un immeuble",
  },
  {
    slug: "textile-objets",
    title: "T-shirts, casquettes & mugs",
    short:
      "Textiles et objets personnalisés aux couleurs de votre marque, pour vos équipes, vos événements ou vos cadeaux professionnels.",
    long:
      "Un t-shirt porté, un mug utilisé chaque matin : l’objet publicitaire fait circuler votre marque au quotidien. Nous personnalisons textiles et objets avec un rendu net et durable.",
    usages: ["T-shirts et polos", "Casquettes", "Mugs", "Cadeaux d’entreprise"],
    publics: "Entreprises, associations, équipes sportives, événements.",
    image: s3,
    alt: "T-shirts blancs, casquettes magenta et mugs personnalisés",
  },
  {
    slug: "logos-identite",
    title: "Logos & identité visuelle",
    short:
      "Création de logos, choix des couleurs et des typographies, déclinaison sur tous vos supports pour une image cohérente.",
    long:
      "Une identité visuelle claire rend votre marque reconnaissable. Nous partons de votre activité et de vos valeurs pour créer un logo et une charte graphique que vous pourrez utiliser partout.",
    usages: ["Création de logo", "Charte graphique", "Papeterie d’entreprise", "Refonte d’identité"],
    publics: "Créateurs d’entreprise, PME, associations en évolution.",
    image: s4,
    alt: "Papeterie de marque avec en-tête, enveloppes et nuancier de couleurs",
  },
  {
    slug: "affiches-flyers",
    title: "Affiches & flyers événementiels",
    short:
      "Des visuels qui attirent l’œil pour vos lancements, concerts, campagnes commerciales et manifestations professionnelles.",
    long:
      "Pour un événement, chaque affiche compte. Nous créons des visuels percutants, lisibles et adaptés à votre public, puis nous les imprimons dans les quantités dont vous avez besoin.",
    usages: ["Affiches", "Flyers", "Invitations", "Visuels pour réseaux sociaux"],
    publics: "Organisateurs, artistes, commerces, institutions.",
    image: s5,
    alt: "Affiches événementielles colorées collées sur un mur en béton",
  },
  {
    slug: "kakemonos-stands",
    title: "Kakémonos & stands salon",
    short:
      "Kakémonos, roll-ups et habillage de stand pour vous démarquer lors des salons, expositions, conférences et dans vos espaces commerciaux.",
    long:
      "Sur un salon, vous avez quelques secondes pour capter l’attention. Nous concevons des supports légers, faciles à installer et cohérents avec votre identité.",
    usages: ["Kakémonos / roll-ups", "Habillage de stand", "Comptoirs personnalisés", "PLV"],
    publics: "Exposants, entreprises, institutions, organisateurs de conférences.",
    image: s6,
    alt: "Stand d’exposition avec trois kakémonos bleu, magenta et jaune",
  },
];
