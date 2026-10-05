export const CONSTRUCTION_PATH = "/construction-amenagement";
export const WHATSAPP_URL = "https://wa.me/2250718920006";

export const constructionCopy = {
  mainTitle: "Construction & Aménagement",
  description:
    "Ivoire Bauhaus vous accompagne de la construction de votre bien jusqu'à son aménagement intérieur. Un seul interlocuteur, du gros œuvre au mobilier sur mesure.",
  keyPoints: [
    "Construction clé en main sur votre terrain",
    "Suivi de chantier et accompagnement de la diaspora",
    "Aménagement intérieur et mobilier sur mesure",
  ],
};

export const services = [
  {
    title: "Construction clé en main",
    description: "Villas, immeubles, locaux commerciaux, sur votre terrain.",
  },
  {
    title: "Suivi de chantier",
    description:
      "Pilotage des travaux, respect des délais et du budget, reporting régulier.",
  },
  {
    title: "Aménagement intérieur",
    description: "Conception et agencement des espaces.",
  },
  {
    title: "Mobilier sur mesure",
    description: "Fabrication de mobilier pour particuliers et professionnels.",
  },
];

export const methodSteps = [
  "Étude de votre projet et de votre terrain",
  "Devis détaillé",
  "Construction et suivi de chantier",
  "Livraison et aménagement",
];

export const methodStepsDetails = [
  {
    number: "01",
    step: "Étape 1",
    title: "Étude de votre projet et de votre terrain",
    description:
      "Analyse de vos besoins, visite technique sur place et étude de faisabilité architecturale de votre parcelle.",
    deliverable: "Diagnostic & esquisse",
    phase: "Cadrage",
  },
  {
    number: "02",
    step: "Étape 2",
    title: "Devis détaillé",
    description:
      "Chiffrage transparent poste par poste, sélection rigoureuse des matériaux et planning prévisionnel d'exécution.",
    deliverable: "Offre transparente",
    phase: "Budget",
  },
  {
    number: "03",
    step: "Étape 3",
    title: "Construction et suivi de chantier",
    description:
      "Pilotage des artisans qualifiés, contrôle qualité continu et reporting régulier avec photos et vidéos pour la diaspora.",
    deliverable: "Reporting & contrôle",
    phase: "Chantier",
  },
  {
    number: "04",
    step: "Étape 4",
    title: "Livraison et aménagement",
    description:
      "Contrôle final des finitions, pose du mobilier sur mesure et remise officielle des clés de votre bien prêt à vivre.",
    deliverable: "Clés en main",
    phase: "Livraison",
  },
];

export const projectTypes = [
  "Villa",
  "Immeuble",
  "Local commercial",
  "Suivi de chantier",
  "Aménagement intérieur",
  "Mobilier sur mesure",
  "Autre",
];

export const aboutCopy = {
  mainTitle: "À propos d'IVOIRE BAUHAUS",
  descriptionOne:
    "IVOIRE BAUHAUS accompagne particuliers et professionnels dans la vente de terrains, la promotion immobilière, la construction pour tiers et l’aménagement intérieur. De la conception à la réalisation, nous allions expertise technique et qualité d’exécution.",
  descriptionTwo:
    "Notre pôle immobilier développe des projets durables. Notre activité Construction & Aménagement prend en charge votre projet sur votre terrain, du gros œuvre au mobilier sur mesure, avec un suivi à chaque étape, y compris pour nos clients de la diaspora.",
};

// Detects legacy advertising content that may still live in Supabase.
const containsOldActivity = (value) =>
  /communication|publicit|publicitaire|camion|affichage|régie|regie|\bLED\b|bâche|panneau/i.test(
    JSON.stringify(value ?? ""),
  );

const isValidKeyPoints = (kp) =>
  Array.isArray(kp) &&
  kp.length >= 3 &&
  kp.slice(0, 3).every((p) => typeof p === "string" && p.trim());

/**
 * Normalizes a TextBauhaus record. The `communication` column is kept as the
 * internal storage key for Construction & Aménagement (no DB migration needed).
 * Legacy advertising content is replaced by the construction defaults; content
 * edited afterwards through the admin is preserved.
 */
export function normalizeActivityRecord(record) {
  if (!record) return record;
  const activity = record.communication;
  const activityOk =
    activity?.mainTitle &&
    activity?.description &&
    isValidKeyPoints(activity?.keyPoints) &&
    !containsOldActivity(activity);
  const aboutOk = record.about?.mainTitle && !containsOldActivity(record.about);
  return {
    ...record,
    communication: activityOk
      ? activity
      : structuredClone(constructionCopy),
    about: aboutOk ? record.about : structuredClone(aboutCopy),
  };
}

export function buildQuoteWhatsAppUrl(values) {
  const message = [
    "Bonjour Ivoire Bauhaus, je souhaite un devis pour mon projet.",
    `Nom : ${values.name.trim()}`,
    `Téléphone : ${values.phone.trim()}`,
    `Localisation du terrain : ${values.location.trim()}`,
    `Type de projet : ${values.projectType}`,
    `Budget indicatif (FCFA) : ${values.budget.trim() || "À définir"}`,
    `Message : ${values.message.trim() || "Non précisé"}`,
  ].join("\n");
  return `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`;
}

// Fallback illustration (Pexels, Mathias Reding) used until the client uploads
// images through the admin. Never fall back to legacy advertising visuals.
/** Resolve an image by storage slot (not array position). */
export function getSlotImage(images, folder, slot) {
  return (images ?? []).find(
    (img) => img.folder === folder && img.index === slot,
  );
}
