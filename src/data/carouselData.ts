import BuildingImg from "../assets/Acceuil0.webp";
import TeamImg from "../assets/Chirurgie.jpg";
import EquipImg from "../assets/Technologie.jpg";

export type CarouselSlide = {
  id: number;
  type: "image" | "video";
  url: string;
  title: string;
  /** Seconde ligne du titre, affichée en blanc atténué */
  accent?: string;
  description: string;
  isActive?: boolean;
};

/** Slide vidéo fixe dans le hero */
export const videoSlide: CarouselSlide = {
  id: 0,
  type: "video",
  url: "/videos/neonatologie.mp4",
  title: "Néonatologie de pointe.",
  description:
    "Une unité de soins néonataux moderne et une équipe dédiée 24h/24 pour veiller sur chaque nouveau-né.",
};

export const initialSlides: CarouselSlide[] = [
  {
    id: 1,
    type: "image",
    url: BuildingImg,
    title: "Votre santé,",
    accent: "notre engagement.",
    description: "Une clinique moderne conçue pour votre confort et votre bien-être.",
  },
  {
    id: 2,
    type: "image",
    url: TeamImg,
    title: "Une équipe experte,",
    accent: "à votre écoute.",
    description: "Des professionnels passionnés, disponibles pour vous 24h/24.",
  },
  {
    id: 3,
    type: "image",
    url: EquipImg,
    title: "Technologie moderne,",
    accent: "soins de confiance.",
    description: "Un plateau technique de dernière génération pour des diagnostics précis.",
  },
];

/** Liste complète par défaut (images + vidéo du hero) */
export const defaultCarouselSlides: CarouselSlide[] = [
  initialSlides[0],
  videoSlide,
  ...initialSlides.slice(1),
];
