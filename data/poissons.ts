export interface Poisson {
  id: number;
  name: string;
  price: number;
  image: string;
  description: string;
}

export const poissons: Poisson[] = [
  {
    id: 1,
    name: "Saumon Atlantique",
    price: 12.99,
    image: "/saumon.jpg",
    description: "Saumon frais de l'Atlantique, riche en oméga-3.",
  },
  {
    id: 2,
    name: "Cabillaud",
    price: 14.50,
    image: "/cabillaud.jpg",
    description: "Cabillaud blanc et ferme, parfait pour les plats cuisinés.",
  },
  {
    id: 3,
    name: "Truite Arc-en-ciel",
    price: 10.75,
    image: "/truite.jpg",
    description: "Truite fraîche d'eau douce, délicate et savoureuse.",
  },
  {
    id: 4,
    name: "Daurade Royale",
    price: 16.20,
    image: "/daurade.jpg",
    description: "Daurade sauvage de Méditerranée, goût fin et texture ferme.",
  },
  {
    id: 5,
    name: "Bar de Ligne",
    price: 18.90,
    image: "/bar.jpg",
    description: "Bar sauvage pêché à la ligne, chair tendre et savoureuse.",
  },
  {
    id: 6,
    name: "Maquereau",
    price: 8.50,
    image: "/maquereau.jpg",
    description: "Maquereau frais et gras, idéal pour les grillades.",
  },
];