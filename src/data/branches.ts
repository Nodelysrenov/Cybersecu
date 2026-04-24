import { Building, Calculator, FileCheck, Hammer, Home, Shield, Camera } from "lucide-react";

export interface BranchService {
  title: string;
  description: string;
}

export interface Branch {
  id: string;
  slug: string;
  name: string;
  colorKey: string;
  hex: string;
  icon: typeof Building;
  shortDescription: string;
  longDescription: string;
  address: string;
  phone: string;
  services: BranchService[];
  legalMention: string;
  seoTitle: string;
  seoDescription: string;
}

export const branches: Branch[] = [
  {
    id: "nodelys",
    slug: "nodelys",
    name: "Nodelys",
    colorKey: "nodelys",
    hex: "#1f315a",
    icon: Building,
    shortDescription: "Domiciliation, secrétariat, permanence téléphonique",
    longDescription: "Nodelys est le cœur du groupe, offrant des services de domiciliation commerciale, de secrétariat externalisé et de permanence téléphonique professionnelle. Basé à Saint-Laurent-du-Var et au Canéopole du Cannet, Nodelys accompagne les entreprises dans leur gestion administrative quotidienne, leur permettant de se concentrer sur leur cœur de métier. Nos espaces de travail et salles de réunion équipées complètent une offre pensée pour les professionnels exigeants des Alpes-Maritimes.",
    address: "42 Route des Vespins, 06700 Saint-Laurent-du-Var & 11 Chemin de l'Industrie, 06110 Le Cannet",
    phone: "04 93 07 09 12",
    services: [
      { title: "Domiciliation commerciale", description: "Adresse professionnelle, réexpédition, numérisation du courrier" },
      { title: "Secrétariat externalisé", description: "Facturation, devis, relances, gestion administrative" },
      { title: "Permanence téléphonique", description: "Accueil d'appels professionnel, gestion agenda" },
      { title: "Location de salles", description: "Salle de réunion et formation équipée" },
      { title: "Services digitaux", description: "Outils à distance, dématérialisation" },
    ],
    legalMention: "",
    seoTitle: "Nodelys — Domiciliation commerciale Alpes-Maritimes",
    seoDescription: "Domiciliation commerciale, secrétariat externalisé et permanence téléphonique à Saint-Laurent-du-Var et Le Cannet. Groupe Nodelys.",
  },
  {
    id: "artcompta",
    slug: "artcompta",
    name: "Art'compta",
    colorKey: "artcompta",
    hex: "#2d6a4f",
    icon: Calculator,
    shortDescription: "Expertise comptable — Inscrit OEC PACA",
    longDescription: "Art'compta SAS est le cabinet d'expertise comptable du Groupe Nodelys, inscrit au tableau de l'Ordre des Experts-Comptables du Conseil Régional PACA. Dirigée par Florent RUDEAU, notre équipe accompagne les entreprises dans la tenue de leur comptabilité, l'établissement de leurs comptes annuels, le conseil fiscal et la gestion de la paie. Nous sommes également à vos côtés pour la transition vers la facture électronique obligatoire dès 2026.",
    address: "11 Chemin de l'Industrie, Bât. A, 3e étage, 06110 Le Cannet",
    phone: "04 93 07 09 12",
    services: [
      { title: "Tenue de comptabilité", description: "Saisie, révision, déclarations TVA" },
      { title: "Comptes annuels", description: "Bilan, compte de résultat, annexe" },
      { title: "Conseil fiscal", description: "Optimisation, structuration, choix de régime" },
      { title: "Accompagnement dirigeants", description: "Création, cession, transmission" },
      { title: "Facture électronique", description: "Conformité obligation 2026, outils cloud" },
      { title: "Paie & RH", description: "Bulletins de salaire, charges sociales, DSN" },
    ],
    legalMention: "Art'compta — SAS au capital de 7 622 € — SIREN 424 771 848 — RCS Cannes — Inscrite au tableau de l'Ordre des Experts-Comptables, Conseil Régional PACA.",
    seoTitle: "Art'compta — Expert-comptable Le Cannet, Alpes-Maritimes",
    seoDescription: "Cabinet d'expertise comptable inscrit OEC PACA. Comptabilité, fiscalité, paie et conseil aux entreprises des Alpes-Maritimes.",
  },
  {
    id: "nodelys-audit",
    slug: "nodelys-audit",
    name: "Nodelys Audit",
    colorKey: "audit",
    hex: "#6b2737",
    icon: FileCheck,
    shortDescription: "Commissariat aux comptes — Inscrit CRCC Aix",
    longDescription: "Var Audit SAS, exerçant sous le nom commercial Nodelys Audit, est spécialisée dans le commissariat aux comptes. Inscrite sur la liste des CAC près la Cour d'appel d'Aix-en-Provence et membre de la CNCC et de la CRCC d'Aix-en-Provence, notre structure réalise des missions légales et contractuelles d'audit pour les entreprises et associations de la région PACA.",
    address: "11 Chemin de l'Industrie, Nodelys, 06110 Le Cannet",
    phone: "04 93 07 09 12",
    services: [
      { title: "Mission légale de CAC", description: "Certification des comptes annuels" },
      { title: "Mission contractuelle", description: "Audit d'acquisition, due diligence" },
      { title: "Conventions réglementées", description: "Rapport sur opérations" },
      { title: "Attestations spéciales", description: "Augmentation de capital, fusion, apport" },
      { title: "Conseil en gouvernance", description: "Contrôle interne et organisation" },
    ],
    legalMention: "Var Audit — Nom commercial : Nodelys Audit — SAS au capital de 16 000 € — SIREN 484 841 192 — RCS Cannes — Inscrite sur la liste des Commissaires aux Comptes près la Cour d'appel d'Aix-en-Provence — Membre de la CNCC et de la CRCC d'Aix-en-Provence.",
    seoTitle: "Nodelys Audit — Commissaire aux comptes Cannes, PACA",
    seoDescription: "Commissariat aux comptes, audit légal et contractuel. Inscrit CRCC Aix-en-Provence. Groupe Nodelys, Le Cannet.",
  },
  {
    id: "nodelys-batiment",
    slug: "nodelys-batiment",
    name: "Nodelys Bâtiment",
    colorKey: "batiment",
    hex: "#c17f24",
    icon: Hammer,
    shortDescription: "Revêtement de sols et murs — 06 et Var Est",
    longDescription: "Modafl SARL, exerçant sous le nom commercial Nodelys Bâtiment, est une entreprise artisanale spécialisée dans le revêtement de sols et murs. Intervenant sur les Alpes-Maritimes et le Var Est, nous réalisons des chantiers pour les particuliers comme pour les professionnels : carrelage, parquet, enduits décoratifs, rénovation de salles de bain, et aménagement de locaux commerciaux et hôteliers.",
    address: "11 Chemin de l'Industrie, Nodelys, 06110 Le Cannet",
    phone: "04 93 07 09 12",
    services: [
      { title: "Carrelage & faïence", description: "Sols et murs, toutes surfaces" },
      { title: "Parquet & sol souple", description: "Pose et rénovation" },
      { title: "Enduits & revêtements muraux", description: "Revêtements décoratifs" },
      { title: "Rénovation salle de bain", description: "Sol, murs, habillage" },
      { title: "Chantiers professionnels", description: "Bureaux, commerces, hôtels" },
      { title: "Chantiers particuliers", description: "Villas, appartements, résidences" },
    ],
    legalMention: "Modafl — Nom commercial : Nodelys Bâtiment — SARL au capital de 100 € — SIREN 934 860 099 — RCS Cannes — Activité artisanale réglementée NAF 4333Z.",
    seoTitle: "Nodelys Bâtiment — Revêtement sols et murs, Alpes-Maritimes",
    seoDescription: "Artisan carreleur, parquet et revêtements. Chantiers particuliers et professionnels en Alpes-Maritimes et Var Est.",
  },
  {
    id: "nodelys-invest",
    slug: "nodelys-invest",
    name: "Nodelys Invest",
    colorKey: "invest",
    hex: "#1a56a0",
    icon: Home,
    shortDescription: "Courtage en crédit — ORIAS 21000474",
    longDescription: "Nodelys Invest est spécialisé dans le courtage en crédit immobilier et professionnel. Immatriculé à l'ORIAS sous le n° 21000474, nous accompagnons les particuliers et les professionnels dans la recherche du meilleur financement : crédit immobilier, crédit professionnel, rachat de crédit, et négociation bancaire, jusqu'au déblocage des fonds.",
    address: "11 Chemin de l'Industrie, Nodelys, 06110 Le Cannet",
    phone: "04 93 07 09 12",
    services: [
      { title: "Crédit immobilier", description: "Résidence principale, locatif, secondaire" },
      { title: "Crédit professionnel", description: "Matériel, fonds de commerce, local" },
      { title: "Rachat de crédit", description: "Renégociation et optimisation" },
      { title: "Montage de dossier", description: "Négociation bancaire personnalisée" },
      { title: "Accompagnement complet", description: "Jusqu'au déblocage des fonds" },
    ],
    legalMention: "Nodelys Invest — Intermédiaire en Opérations de Banque et en Services de Paiement (IOBSP) — Immatriculé à l'ORIAS sous le n° 21000474 — www.orias.fr — Activité soumise au contrôle de l'Autorité de Contrôle Prudentiel et de Résolution (ACPR) — 4 Place de Budapest, CS 92459, 75436 Paris Cedex 09.",
    seoTitle: "Nodelys Invest — Courtier crédit immobilier Alpes-Maritimes",
    seoDescription: "Courtier en crédit immobilier et professionnel. ORIAS 21000474. Financement, rachat de crédit. Groupe Nodelys, Le Cannet.",
  },
  {
    id: "nodelys-assurance",
    slug: "nodelys-assurance",
    name: "Nodelys Assurance",
    colorKey: "assurance",
    hex: "#1a6b8a",
    icon: Shield,
    shortDescription: "Courtage en assurance — ORIAS 26003739",
    longDescription: "Nodelys Assurance est un courtier en assurance immatriculé à l'ORIAS sous le n° 26003739. Nous proposons des solutions d'assurance adaptées aux professionnels et aux entreprises : multirisque, décennale BTP, responsabilité civile, assurance de biens, prévoyance et mutuelle pour dirigeants et salariés.",
    address: "11 Chemin de l'Industrie, Nodelys, 06110 Le Cannet",
    phone: "04 93 07 09 12",
    services: [
      { title: "Multirisque professionnelle", description: "Protection complète de votre activité" },
      { title: "Assurance décennale BTP", description: "Couverture obligatoire chantiers" },
      { title: "RC professionnelle", description: "Responsabilité civile métier" },
      { title: "Assurance de biens", description: "Locaux, matériel, flotte" },
      { title: "Prévoyance & mutuelle", description: "Dirigeants, salariés, garantie homme-clé" },
    ],
    legalMention: "Nodelys Assurance — Courtier en assurance — Immatriculé à l'ORIAS sous le n° 26003739 — www.orias.fr — Activité soumise au contrôle de l'ACPR — Garantie financière et RC professionnelle conformes aux articles L. 512-6 et L. 512-7 du Code des assurances.",
    seoTitle: "Nodelys Assurance — Courtier assurance Le Cannet, PACA",
    seoDescription: "Courtier en assurance professionnelle. Décennale BTP, RC pro, multirisque. ORIAS 26003739. Groupe Nodelys.",
  },
  {
    id: "cyber-secu",
    slug: "cyber-secu",
    name: "Cyber Secu",
    colorKey: "cyber",
    hex: "#2d3436",
    icon: Camera,
    shortDescription: "Drone, inspection bâtiment, vidéosurveillance",
    longDescription: "Cyber Secu est la branche sécurité et inspection du Groupe Nodelys. Avec un télépilote certifié DGAC, nous proposons des services de surveillance de propriétés par drone, d'inspection de bâtiments et de toitures, de suivi de chantiers BTP, ainsi que l'installation et la maintenance de systèmes de vidéosurveillance. Notre clientèle privilégiée : les propriétaires de villas et domaines de la Côte d'Azur.",
    address: "11 Chemin de l'Industrie, Nodelys, 06110 Le Cannet",
    phone: "04 93 07 09 12",
    services: [
      { title: "Surveillance par drone", description: "Villas, domaines, résidences" },
      { title: "Inspection de bâtiments", description: "Détection défauts, rapport photo/vidéo" },
      { title: "Surveillance de chantiers", description: "Suivi aérien, sécurité de site" },
      { title: "Vidéosurveillance", description: "Caméras IP, NVR, accès mobile" },
      { title: "Maintenance & télésurveillance", description: "Contrats de suivi annuels" },
    ],
    legalMention: "Cyber Secu — Télépilote certifié DGAC — Opérations réalisées conformément à la réglementation européenne EASA (UAS) et à l'arrêté du 24 décembre 2015. RC professionnelle souscrite.",
    seoTitle: "Cyber Secu — Surveillance drone Côte d'Azur, vidéosurveillance",
    seoDescription: "Surveillance par drone, inspection bâtiment, vidéosurveillance. Télépilote certifié DGAC. Côte d'Azur et Alpes-Maritimes.",
  },
];

export const getBranchBySlug = (slug: string): Branch | undefined => {
  return branches.find((b) => b.slug === slug);
};
