export type InvitationOpening =
  | "wax-seal-envelope"
  | "double-gates"
  | "curtains"
  | "book"
  | "passport-ticket"
  | "arch-lattice"
  | "lantern-candle"
  | "scratch"
  | "frosted-glass"
  | "split-panels"
  | "origami"
  | "vinyl"
  | "map-journey"
  | "photo-curtain";

export type InvitationTheme = {
  id: string;
  name: string;
  category: string;
  tags: string[];
  format: "full" | "save-the-date" | "rsvp-only" | "multi-event" | "bilingual";
  opening: InvitationOpening;
  colors: {
    paper: string;
    surface: string;
    pearl: string;
    mist: string;
    accent: string;
    ink: string;
    metallic: string;
    muted: string;
  };
  fonts: {
    script?: string;
    serif: string;
    body: string;
    label: string;
  };
  shape: "arch" | "oval" | "rectangle" | "ticket" | "scallop" | "editorial";
  motion: {
    openingMs: number;
    easing: string;
    reveal: "fade-rise" | "blur-clear" | "curtain" | "none";
  };
  assets: {
    cover: string;
    openingLayers: string[];
    innerCard?: string;
    seal?: string;
    paperTexture?: string;
    venue?: string;
    attire?: string;
    frame?: string;
    travel?: string;
    rsvpEnvelope?: string;
    monogram?: string;
    scratchReveal?: string;
  };
  music?: {
    type: "licensed-file" | "generated-audio" | "webaudio";
    url?: string;
    volume: number;
    licenceNote: string;
  };
  sections: Array<{
    id: string;
    visible: boolean;
    background: string;
  }>;
  rsvp: {
    deadline: string;
    allowPlusOne: boolean;
    allowChildren: boolean;
    maxChildren: number;
    mealChoice: boolean;
    dietaryFields: "none" | "main-only" | "per-guest";
    multiEvent: boolean;
    demoMode: boolean;
  };
  locale: {
    languages: string[];
    rtl: boolean;
  };
};

export const exampleTheme: InvitationTheme = {
  id: "iridescent-reverie",
  name: "Iridescent Reverie",
  category: "Luxury",
  tags: ["Romantic", "Classic", "Pearl"],
  format: "full",
  opening: "wax-seal-envelope",
  colors: {
    paper: "#f8f3ea",
    surface: "#fffdf8",
    pearl: "#e9d8d2",
    mist: "#a9bcc7",
    accent: "#5f7386",
    ink: "#22344a",
    metallic: "#b08d57",
    muted: "#718596",
  },
  fonts: {
    script: "Pinyon Script",
    serif: "Cormorant Garamond",
    body: "Jost",
    label: "Jost",
  },
  shape: "oval",
  motion: {
    openingMs: 3400,
    easing: "cubic-bezier(0.22, 1, 0.36, 1)",
    reveal: "blur-clear",
  },
  assets: {
    cover: "/invitations/iridescent-reverie/envelope-cover.webp",
    openingLayers: [],
    venue: "/invitations/iridescent-reverie/venue.webp",
    attire: "/invitations/iridescent-reverie/attire.webp",
    travel: "/invitations/iridescent-reverie/travel-stamps.webp",
  },
  music: {
    type: "webaudio",
    volume: 0.14,
    licenceNote: "Generated ambient loop; replace with licensed track if required.",
  },
  sections: [
    { id: "hero", visible: true, background: "pearl-cover" },
    { id: "countdown", visible: true, background: "ornate-plaque" },
    { id: "location", visible: true, background: "ivory" },
    { id: "schedule", visible: true, background: "silk-sides" },
    { id: "dress-code", visible: true, background: "lace-frame" },
    { id: "transport", visible: true, background: "ivory" },
    { id: "stay", visible: true, background: "mist" },
    { id: "gifts", visible: true, background: "slate-panel" },
    { id: "rsvp", visible: true, background: "slate-pattern" },
    { id: "closing", visible: true, background: "navy" },
  ],
  rsvp: {
    deadline: "2027-05-01",
    allowPlusOne: true,
    allowChildren: true,
    maxChildren: 4,
    mealChoice: false,
    dietaryFields: "per-guest",
    multiEvent: false,
    demoMode: true,
  },
  locale: {
    languages: ["en"],
    rtl: false,
  },
};
