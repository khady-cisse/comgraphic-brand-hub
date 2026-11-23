import cartes from "@/assets/realisation-cartes.webp";
import grandFormat from "@/assets/realisation-flyer-grand-format.webp";
import textile from "@/assets/realisation-polo.webp";
import etiquette from "@/assets/realisation-etiquettes.webp";
import pulls from "@/assets/realisation-pulls.webp";
import sachet from "@/assets/realisation-sachet-kalom.webp";
import sac from "@/assets/realisation-sac-bapteme.webp";
import brochure from "@/assets/realisation-brochure-hazar.webp";
import kakemonos from "@/assets/realisation-kakemonos.webp";

export const CONTACT = {
  address: "Camberene 2, villa n° 100A, Dakar – Sénégal",
  email: "gsddakar@gmail.com",
  phone: "+221 33 835 42 30",
  phoneHref: "tel:+221338354230",
  whatsappPhone: "+221 77 640 42 61",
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
    slug: "impression-petit-format",
    title: "Impression numérique petit format",
    short:
      "Cartes de visite, flyers, brochures, dépliants, factures, enveloppes, invitations et documents administratifs.",
    long: "Nous réalisons vos supports imprimés courants avec précision, des cartes de visite aux documents administratifs, dans des formats, papiers et finitions adaptés à vos besoins.",
    usages: [
      "Cartes de visite",
      "Flyers",
      "Brochures",
      "Dépliants",
      "Factures",
      "Enveloppes",
      "Invitations",
    ],
    publics: "Entreprises, commerces, associations, particuliers et professionnels.",
    image: cartes,
    alt: "Cartes de visite personnalisées ComGraphic",
  },
  {
    slug: "grand-format-publicite",
    title: "Impression grand format et publicité",
    short: "Bâches, banderoles, affiches, posters, roll-up, kakémonos et supports événementiels.",
    long: "Nos solutions grand format donnent une forte visibilité à vos messages sur les façades, à l’extérieur comme à l’intérieur, lors d’événements ou dans vos points de vente.",
    usages: ["Bâches", "Banderoles", "Affiches", "Posters", "Roll-up", "Kakémonos"],
    publics: "Commerces, entreprises, organisateurs d’événements et institutions.",
    image: grandFormat,
    alt: "Flyer publicitaire pour l’impression grand format",
  },
  {
    slug: "impression-textile-dtf",
    title: "Impression textile et DTF",
    short:
      "Personnalisation de tee-shirts, polos, maillots, tenues professionnelles, sacs et vêtements.",
    long: "Nous personnalisons vos vêtements et textiles par impression DTF ou selon la technique adaptée, pour des équipes, des événements ou des commandes promotionnelles.",
    usages: ["Tee-shirts", "Polos", "Maillots", "Tenues professionnelles", "Sacs", "Vêtements"],
    publics: "Entreprises, équipes, associations, écoles, commerces et particuliers.",
    image: textile,
    alt: "Polo rouge personnalisé pour un restaurant",
  },
  {
    slug: "adhesifs-vinyle",
    title: "Impression sur adhésifs et vinyle",
    short:
      "Stickers, autocollants, étiquettes, lettrage, décoration de vitrines et habillage de véhicules.",
    long: "Nous découpons et imprimons vos adhésifs et supports vinyle pour communiquer en intérieur comme en extérieur, sur vitrines, murs, véhicules ou objets.",
    usages: [
      "Stickers",
      "Autocollants",
      "Étiquettes",
      "Lettrage",
      "Décoration de vitrines",
      "Habillage de véhicules",
    ],
    publics: "Commerces, entreprises, collectivités et particuliers.",
    image: etiquette,
    alt: "Étiquettes imprimées aux couleurs ComGraphic",
  },
  {
    slug: "infographie-creation",
    title: "Infographie et création graphique",
    short:
      "Création de logos, flyers, affiches, cartes de visite, brochures, retouches photo et mise en page.",
    long: "Nous concevons des visuels clairs, cohérents et adaptés à votre identité pour valoriser votre entreprise sur tous ses supports de communication.",
    usages: [
      "Création de logo",
      "Flyers",
      "Affiches",
      "Cartes de visite",
      "Brochures",
      "Retouches photo",
      "Mise en page",
    ],
    publics: "Entrepreneurs, PME, associations, événements et particuliers.",
    image: pulls,
    alt: "Affiche promotionnelle pour l’impression de pulls",
  },
  {
    slug: "finition-faconnage",
    title: "Finition et façonnage",
    short: "Plastification, reliure, découpe, pliage, assemblage, pelliculage et pose d’œillets.",
    long: "Nous assurons les finitions indispensables pour protéger, assembler et présenter vos documents et supports avec une qualité professionnelle.",
    usages: [
      "Plastification",
      "Reliure",
      "Découpe",
      "Pliage",
      "Assemblage",
      "Pelliculage",
      "Pose d’œillets",
    ],
    publics: "Entreprises, écoles, administrations, commerces et particuliers.",
    image: etiquette,
    alt: "Étiquettes et supports imprimés finis",
  },
  {
    slug: "packaging-emballages",
    title: "Packaging et emballages personnalisés",
    short: "Sacs publicitaires, boîtes, étiquettes, pochettes et emballages personnalisés.",
    long: "Nous créons des emballages et conditionnements personnalisés qui renforcent la présentation de vos produits et la visibilité de votre marque.",
    usages: ["Sacs publicitaires", "Boîtes", "Étiquettes", "Pochettes", "Emballages personnalisés"],
    publics: "Commerces, marques, événements, entreprises et créateurs.",
    image: sachet,
    alt: "Sachet cartonné personnalisé Kalom Shoes",
  },
  {
    slug: "objets-publicitaires",
    title: "Objets publicitaires et cadeaux personnalisés",
    short: "Mugs, stylos, porte-clés, badges, gourdes et cadeaux d’entreprise.",
    long: "Nous personnalisons des objets utiles aux couleurs de votre marque pour vos campagnes, équipes, salons et cadeaux d’entreprise.",
    usages: ["Mugs", "Stylos", "Porte-clés", "Badges", "Gourdes", "Cadeaux d’entreprise"],
    publics: "Entreprises, associations, événements, équipes et clients professionnels.",
    image: sac,
    alt: "Sac cadeau personnalisé pour un baptême",
  },
  {
    slug: "bureautique-reproduction",
    title: "Bureautique et reproduction de documents",
    short:
      "Photocopies, impressions couleur et noir et blanc, numérisation, saisie de textes, CV et dossiers.",
    long: "Nous prenons en charge vos besoins de reproduction, de numérisation et de préparation de documents pour un rendu lisible et soigné.",
    usages: [
      "Photocopies",
      "Impression couleur",
      "Impression noir et blanc",
      "Numérisation",
      "Saisie de textes",
      "CV",
      "Dossiers",
    ],
    publics: "Particuliers, étudiants, entreprises et administrations.",
    image: cartes,
    alt: "Cartes de visite et supports imprimés",
  },
  {
    slug: "impression-specialisee",
    title: "Impression spécialisée",
    short:
      "Plans architecturaux, dessins techniques, documents de chantier et supports pédagogiques.",
    long: "Nous imprimons vos documents techniques et pédagogiques dans les formats nécessaires, avec lisibilité et précision pour vos chantiers et formations.",
    usages: [
      "Plans architecturaux",
      "Dessins techniques",
      "Documents de chantier",
      "Supports pédagogiques",
    ],
    publics: "Architectes, bureaux d’études, artisans, écoles et professionnels du bâtiment.",
    image: brochure,
    alt: "Brochure de présentation pour HAZAR Bâtiment et Travaux Publics",
  },
  {
    slug: "signaletique-visuelle",
    title: "Signalétique et communication visuelle",
    short:
      "Enseignes, panneaux publicitaires, plaques professionnelles, signalétique intérieure et extérieure.",
    long: "Nous réalisons des solutions de signalétique visibles et durables pour orienter, informer et valoriser vos locaux ou vos activités.",
    usages: [
      "Enseignes",
      "Panneaux publicitaires",
      "Plaques professionnelles",
      "Signalétique intérieure",
      "Signalétique extérieure",
    ],
    publics: "Commerces, entreprises, administrations, institutions et professionnels.",
    image: kakemonos,
    alt: "Kakémonos publicitaires ComGraphic",
  },
];
