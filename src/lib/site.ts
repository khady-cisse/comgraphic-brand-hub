import s1 from "@/assets/s1-cartes.jpg";
import s2 from "@/assets/s2-baches.jpg";
import s3 from "@/assets/s3-textile.jpg";
import s4 from "@/assets/s4-identite.jpg";
import s5 from "@/assets/s5-affiches.jpg";
import s6 from "@/assets/s6-salon.jpg";

export const CONTACT = {
  address: "Camberene 2, villa n° 100A, Dakar – Sénégal",
  email: "gsddakar@gmail.com",
  phone: "+221 33 835 42 30",
  phoneHref: "tel:+221338354230",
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
    short: "Cartes de visite, flyers, brochures, dépliants, factures, enveloppes, invitations et documents administratifs.",
    long: "Nous réalisons vos supports imprimés courants avec précision, des cartes de visite aux documents administratifs, dans des formats, papiers et finitions adaptés à vos besoins.",
    usages: ["Cartes de visite", "Flyers", "Brochures", "Dépliants", "Factures", "Enveloppes", "Invitations"],
    publics: "Entreprises, commerces, associations, particuliers et professionnels.",
    image: s1,
    alt: "Cartes de visite et documents imprimés",
  },
  {
    slug: "grand-format-publicite",
    title: "Impression grand format et publicité",
    short: "Bâches, banderoles, affiches, posters, roll-up, kakémonos et supports événementiels.",
    long: "Nos solutions grand format donnent une forte visibilité à vos messages sur les façades, à l’extérieur comme à l’intérieur, lors d’événements ou dans vos points de vente.",
    usages: ["Bâches", "Banderoles", "Affiches", "Posters", "Roll-up", "Kakémonos"],
    publics: "Commerces, entreprises, organisateurs d’événements et institutions.",
    image: s2,
    alt: "Bâche publicitaire grand format",
  },
  {
    slug: "impression-textile-dtf",
    title: "Impression textile et DTF",
    short: "Personnalisation de tee-shirts, polos, maillots, tenues professionnelles, sacs et vêtements.",
    long: "Nous personnalisons vos vêtements et textiles par impression DTF ou selon la technique adaptée, pour des équipes, des événements ou des commandes promotionnelles.",
    usages: ["Tee-shirts", "Polos", "Maillots", "Tenues professionnelles", "Sacs", "Vêtements"],
    publics: "Entreprises, équipes, associations, écoles, commerces et particuliers.",
    image: s3,
    alt: "Textiles personnalisés aux couleurs d’une marque",
  },
  {
    slug: "adhesifs-vinyle",
    title: "Impression sur adhésifs et vinyle",
    short: "Stickers, autocollants, étiquettes, lettrage, décoration de vitrines et habillage de véhicules.",
    long: "Nous découpons et imprimons vos adhésifs et supports vinyle pour communiquer en intérieur comme en extérieur, sur vitrines, murs, véhicules ou objets.",
    usages: ["Stickers", "Autocollants", "Étiquettes", "Lettrage", "Décoration de vitrines", "Habillage de véhicules"],
    publics: "Commerces, entreprises, collectivités et particuliers.",
    image: s6,
    alt: "Adhésifs et vinyles appliqués sur une surface",
  },
  {
    slug: "infographie-creation",
    title: "Infographie et création graphique",
    short: "Création de logos, flyers, affiches, cartes de visite, brochures, retouches photo et mise en page.",
    long: "Nous concevons des visuels clairs, cohérents et adaptés à votre identité pour valoriser votre entreprise sur tous ses supports de communication.",
    usages: ["Création de logo", "Flyers", "Affiches", "Cartes de visite", "Brochures", "Retouches photo", "Mise en page"],
    publics: "Entrepreneurs, PME, associations, événements et particuliers.",
    image: s4,
    alt: "Papeterie et création graphique de marque",
  },
  {
    slug: "finition-faconnage",
    title: "Finition et façonnage",
    short: "Plastification, reliure, découpe, pliage, assemblage, pelliculage et pose d’œillets.",
    long: "Nous assurons les finitions indispensables pour protéger, assembler et présenter vos documents et supports avec une qualité professionnelle.",
    usages: ["Plastification", "Reliure", "Découpe", "Pliage", "Assemblage", "Pelliculage", "Pose d’œillets"],
    publics: "Entreprises, écoles, administrations, commerces et particuliers.",
    image: s1,
    alt: "Documents imprimés avec finitions professionnelles",
  },
  {
    slug: "packaging-emballages",
    title: "Packaging et emballages personnalisés",
    short: "Sacs publicitaires, boîtes, étiquettes, pochettes et emballages personnalisés.",
    long: "Nous créons des emballages et conditionnements personnalisés qui renforcent la présentation de vos produits et la visibilité de votre marque.",
    usages: ["Sacs publicitaires", "Boîtes", "Étiquettes", "Pochettes", "Emballages personnalisés"],
    publics: "Commerces, marques, événements, entreprises et créateurs.",
    image: s4,
    alt: "Emballages et conditionnements personnalisés",
  },
  {
    slug: "objets-publicitaires",
    title: "Objets publicitaires et cadeaux personnalisés",
    short: "Mugs, stylos, porte-clés, badges, gourdes et cadeaux d’entreprise.",
    long: "Nous personnalisons des objets utiles aux couleurs de votre marque pour vos campagnes, équipes, salons et cadeaux d’entreprise.",
    usages: ["Mugs", "Stylos", "Porte-clés", "Badges", "Gourdes", "Cadeaux d’entreprise"],
    publics: "Entreprises, associations, événements, équipes et clients professionnels.",
    image: s3,
    alt: "Objets publicitaires personnalisés",
  },
  {
    slug: "bureautique-reproduction",
    title: "Bureautique et reproduction de documents",
    short: "Photocopies, impressions couleur et noir et blanc, numérisation, saisie de textes, CV et dossiers.",
    long: "Nous prenons en charge vos besoins de reproduction, de numérisation et de préparation de documents pour un rendu lisible et soigné.",
    usages: ["Photocopies", "Impression couleur", "Impression noir et blanc", "Numérisation", "Saisie de textes", "CV", "Dossiers"],
    publics: "Particuliers, étudiants, entreprises et administrations.",
    image: s1,
    alt: "Documents bureautiques imprimés et reproduits",
  },
  {
    slug: "impression-specialisee",
    title: "Impression spécialisée",
    short: "Plans architecturaux, dessins techniques, documents de chantier et supports pédagogiques.",
    long: "Nous imprimons vos documents techniques et pédagogiques dans les formats nécessaires, avec lisibilité et précision pour vos chantiers et formations.",
    usages: ["Plans architecturaux", "Dessins techniques", "Documents de chantier", "Supports pédagogiques"],
    publics: "Architectes, bureaux d’études, artisans, écoles et professionnels du bâtiment.",
    image: s2,
    alt: "Plans et documents techniques grand format",
  },
  {
    slug: "signaletique-visuelle",
    title: "Signalétique et communication visuelle",
    short: "Enseignes, panneaux publicitaires, plaques professionnelles, signalétique intérieure et extérieure.",
    long: "Nous réalisons des solutions de signalétique visibles et durables pour orienter, informer et valoriser vos locaux ou vos activités.",
    usages: ["Enseignes", "Panneaux publicitaires", "Plaques professionnelles", "Signalétique intérieure", "Signalétique extérieure"],
    publics: "Commerces, entreprises, administrations, institutions et professionnels.",
    image: s6,
    alt: "Signalétique professionnelle pour un commerce",
  },
];
