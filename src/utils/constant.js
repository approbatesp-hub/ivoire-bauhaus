import {
  Building2,
  FileText,
  Home,
  LayoutGrid,
  Phone,
  HardHat,
} from "lucide-react";
import toast from "react-hot-toast";

export const sections = [
  {
    id: "promotion",
    title: "Promotion Immobilière",
    icon: Building2,
    color: "emerald",
    fields: [
      { id: "mainTitle", label: "Titre Principal", type: "text" },
      { id: "descriptionOne", label: "Description Un", type: "textarea" },
      { id: "descriptionTwo", label: "Description Deux", type: "textarea" },
    ],
  },
  {
    // "communication" is kept as the internal storage key (Supabase column)
    // for the Construction & Aménagement activity.
    id: "communication",
    title: "Construction & Aménagement",
    icon: HardHat,
    color: "teal",
    fields: [
      { id: "mainTitle", label: "Titre Principal", type: "text" },
      { id: "description", label: "Description", type: "textarea" },
    ],
  },
  {
    id: "about",
    title: "À Propos",
    icon: FileText,
    color: "blue",
    fields: [
      { id: "mainTitle", label: "Titre Principal", type: "text" },
      { id: "descriptionOne", label: "Description Un", type: "textarea" },
      { id: "descriptionTwo", label: "Description Deux", type: "textarea" },
    ],
  },
];

export const validationInput = (state, id) => {
  if (id === "promotion") {
    if (
      !state[id].mainTitle ||
      !state[id].descriptionOne ||
      !state[id].descriptionTwo ||
      !state[id].keyPoints[0].title ||
      !state[id].keyPoints[1].title ||
      !state[id].keyPoints[2].title ||
      !state[id].keyPoints[0].description ||
      !state[id].keyPoints[1].description ||
      !state[id].keyPoints[2].description
    ) {
      return toast.error(`Champs manquants section PROMOTION IMMOBILIÈRE`);
    }
  }

  if (id === "communication") {
    if (
      !state[id].mainTitle ||
      !state[id].description ||
      !state[id].keyPoints?.[0]?.trim() ||
      !state[id].keyPoints?.[1]?.trim() ||
      !state[id].keyPoints?.[2]?.trim()
    ) {
      return toast.error(`Champs manquants section CONSTRUCTION & AMÉNAGEMENT`);
    }
  }
  if (id === "about") {
    if (
      !state[id].mainTitle ||
      !state[id].descriptionOne ||
      !state[id].descriptionTwo
    ) {
      return toast.error(`Champs manquants section A PROPOS`);
    }
  }
  return true;
};

export const sectionsImages = [
  {
    id: "landing",
    title: "Page d'Accueil — Immobilier",
    icon: Home,
    color: "blue",
    items: [
      { title: "Photo couverture immobilier", slot: 0 },
      { title: "Photo BTP", slot: 2 },
    ],
  },
  {
    id: "construction",
    title: "Construction & Aménagement",
    icon: HardHat,
    color: "teal",
    items: [
      { title: "Couverture accueil et page construction", slot: 0 },
      { title: "Présentation construction sur l’accueil", slot: 1 },
    ],
  },
  {
    id: "promotion",
    title: "Promotion Immobilière - Ivoire Gardens",
    icon: Building2,
    color: "emerald",
    items: [
      { title: "Vue Principale" },
      { title: "Vue 2" },
      { title: "Vue 3" },
      { title: "Vue 4" },
      { title: "Vue 5" },
    ],
  },
  {
    id: "angre",
    title: "Promotion Immobilière - Ivoire Horizons Angré",
    icon: Building2,
    color: "amber",
    items: [
      { title: "Vue Principale" },
      { title: "Vue 2" },
      { title: "Vue 3" },
      { title: "Vue 4" },
      { title: "Vue 5" },
    ],
  },
];
