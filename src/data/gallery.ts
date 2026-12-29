export const filters = ["All", "Training", "Robotics", "AI", "Projects", "Events"] as const;
export type Filter = typeof filters[number];

export type Photo = {
  id: string;
  caption: string;
  alt: string;
  categories: Exclude<Filter, "All">[];
  location?: string;
  date?: string;
  position?: string;
  featured?: boolean;
};

// Only add approved photos. Identifiable students require institution and guardian permission.
export const photos: Photo[] = [
  {
    id: "traffic-signal",
    caption: "A miniature traffic signal",
    alt: "Red, amber and green lights above a digital display beside a miniature road with striped edges.",
    categories: ["Projects", "Events"],
  },
  {
    id: "tabletop-models",
    caption: "At the exhibition table",
    alt: "A student stands behind the model road and the pink door circuit laid out on a white table.",
    categories: ["Events"],
  },
  {
    id: "model-door",
    caption: "A card reader and a model door",
    alt: "A blue key fob and card beside a wired reader and a pink door with a motorised arm.",
    categories: ["Projects", "Robotics", "Events"],
  },
  {
    id: "visitors",
    caption: "Beside the road model",
    alt: "A student and an adult stand on either side of the miniature traffic signal at the exhibition.",
    categories: ["Events"],
  },
  {
    id: "barrier-arm",
    caption: "The barrier arm from above",
    alt: "A green arm stretches across the model road from a motor wired to a controller.",
    categories: ["Robotics", "Projects", "Events"],
  },
  {
    id: "student-portrait",
    caption: "A portrait at the exhibition",
    alt: "A student stands with arms folded in front of the display table.",
    categories: ["Events"],
  },
  {
    id: "two-models",
    caption: "Two prototypes side by side",
    alt: "A road barrier and a door mechanism sit between printed leaflets on the exhibition table.",
    categories: ["Projects", "Events"],
  },
  {
    id: "project-spotlight",
    caption: "A smile by the project display",
    alt: "A smiling student stands beside the table with the miniature road and signal.",
    categories: ["Events"],
    featured: true,
  },
  {
    id: "reader-circuit",
    caption: "Inside the card reader circuit",
    alt: "Overhead view of the reader, controller, buzzer, battery holder and wiring on a grey board.",
    categories: ["Projects", "Events"],
  },
  {
    id: "portrait-at-display",
    caption: "A moment at the exhibition",
    alt: "A student and an adult holding a leaflet stand together in front of the electronics display.",
    categories: ["Events"],
  },
  {
    id: "motor-wiring",
    caption: "How the barrier motor connects",
    alt: "Wires run from the blue controller to a small motor behind the wooden support on the model road.",
    categories: ["Robotics", "Projects", "Events"],
  },
  {
    id: "display-table",
    caption: "Along the display table",
    alt: "A view down the length of the table with leaflets, the door circuit and the model road.",
    categories: ["Projects", "Events"],
  },
  {
    id: "door-wiring",
    caption: "The door mechanism up close",
    alt: "A small servo with a purple arm wired to the controller beside a battery pack and card reader.",
    categories: ["Robotics", "Projects", "Events"],
    position: "center 60%",
  },
];
