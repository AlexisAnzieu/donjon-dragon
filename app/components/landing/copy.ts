export type Lang = "fr" | "en";

export const LANG_COOKIE_NAME = "lang";

export function pickLang(
  query: string | string[] | undefined,
  acceptLanguage: string | null,
  saved?: string
): Lang {
  if (query === "fr" || query === "en") {
    return query;
  }
  if (saved === "fr" || saved === "en") {
    return saved;
  }
  if (!acceptLanguage) {
    return "fr";
  }
  const tags = acceptLanguage
    .split(",")
    .map((part) => {
      const [tag, ...params] = part.trim().toLowerCase().split(";");
      const q = params.find((p) => p.trim().startsWith("q="));
      return { tag, q: q ? Number(q.trim().slice(2)) || 0 : 1 };
    })
    .sort((a, b) => b.q - a.q);
  for (const { tag } of tags) {
    if (tag.startsWith("fr")) return "fr";
    if (tag.startsWith("en")) return "en";
  }
  return "en";
}

const fr = {
  meta: {
    title: "D&D craft · table virtuelle pour Donjons & Dragons",
    description:
      "Carte de combat en temps réel avec brouillard de guerre, bestiaire de plus de 900 monstres, création de personnages, sons et lumières pour vos parties de D&D.",
  },
  hero: {
    title: "Toute la partie tient sur un seul écran.",
    lede: "D\u00a0&\u00a0D craft est une table virtuelle pour maîtres du jeu\u00a0: carte de combat avec brouillard de guerre, bestiaire de plus de 900 monstres, création de personnages, sons et lumières. Dans le navigateur, et open source.",
    primary: "Lancer une partie",
    secondary: "Explorer le bestiaire",
    note: "Chaque déplacement de jeton est synchronisé en temps réel entre les écrans.",
    caption: "Illustration de l'interface, avec des exemples.",
  },
  board: {
    label:
      "Carte de combat de D&D craft : trois héros éclairés par une torche, un aboleth à la lisière du brouillard de guerre, et le pinceau du MJ qui révèle la salle.",
    session: "La crypte noyée · session 4",
    online: "3 en ligne",
    monster: "Aboleth",
    stats: "PV 98/135 · CA 17 · FP 10",
    sound: "Ambiance : grotte humide",
    brush: "Révéler",
  },
  features: {
    title: "Ce que le MJ jongle d'habitude, réuni au même endroit.",
    intro:
      "Préparez la session, menez le combat et tenez l'ambiance sans changer d'onglet ni d'outil.",
    items: [
      {
        icon: "map",
        title: "Carte de combat",
        text: "Jetons déplaçables, brouillard de guerre au pinceau, zoom, image de fond et plein écran.",
      },
      {
        icon: "dragon",
        title: "Bestiaire",
        text: "Plus de 900 monstres en français, filtrables par nom, avec PV, CA et FP sous les yeux.",
        link: { href: "/monsters", label: "Ouvrir le bestiaire" },
      },
      {
        icon: "heart",
        title: "Jetons vivants",
        text: "Points de vie, taille, visibilité côté joueurs et un menu contextuel sur chaque jeton.",
      },
      {
        icon: "hero",
        title: "Personnages",
        text: "Un créateur pas à pas : race, classe, historique, caractéristiques, compétences, sorts, équipement.",
        link: { href: "/character/edit", label: "Créer un personnage" },
      },
      {
        icon: "swords",
        title: "Armes et armures",
        text: "39 armes et 14 armures avec prix, dégâts, poids et propriétés, comme au comptoir du forgeron.",
        link: { href: "/weapons", label: "Voir les armes" },
      },
      {
        icon: "music",
        title: "Sons",
        text: "Vos bibliothèques, la recherche Freesound et des effets déclenchés depuis un contrôleur MIDI.",
      },
      {
        icon: "light",
        title: "Lumières",
        text: "Des effets lumineux pilotés par Lumia Stream et WLED, au rythme de la scène.",
      },
      {
        icon: "scroll",
        title: "Campagnes",
        text: "Plusieurs parties, plusieurs sessions par partie, et on passe de l'une à l'autre en un clic.",
      },
    ],
  },
  table: {
    title: "La partie déborde de l'écran.",
    intro:
      "Branchez le matériel que vous avez déjà : D&D craft parle à votre imprimante, à vos pads et à vos lumières.",
    ticket: {
      name: "Aboleth",
      kind: "aberration, taille G, loyal mauvais",
      rows: [
        ["Classe d'armure", "17"],
        ["Points de vie", "135"],
        ["Facteur de puissance", "10"],
      ],
      foot: "Imprimé depuis le bestiaire",
    },
    pads: ["Pluie", "Taverne", "Combat", "Tonnerre", "Forêt", "Crypte", "Dragon", "Silence"],
    light: "Feu de camp",
    objects: [
      {
        title: "Imprimante thermique",
        text: "La fiche du monstre sort sur papier, posée à côté de l'écran du MJ.",
      },
      {
        title: "Contrôleur MIDI",
        text: "Un pad, un son : les effets partent sans quitter la carte des yeux.",
      },
      {
        title: "Lumia Stream et WLED",
        text: "La pièce passe au rouge braise quand le dragon entre en scène.",
      },
    ],
  },
  quiz: {
    title: "Pas d'idée de personnage ? Douze questions suffisent.",
    text: "Le quiz associe vos réponses à une race et à une classe, puis le créateur de personnage prend le relais.",
    cta: "Faire le quiz",
    progress: "Question 1 sur 12",
    question: "Comment préfères-tu passer ton week-end ?",
    answers: [
      "Randonnée et photographie nature",
      "Dans un café à partager des anecdotes",
      "À explorer des quartiers inconnus",
      "Dans mon atelier à bricoler",
    ],
    note: "",
  },
  cta: {
    title: "Créez une partie, invitez la table.",
    text: "Connectez-vous, créez votre partie et sa première session : le tableau de bord s'occupe du reste.",
    signIn: "Se connecter",
    signUp: "Créer un compte",
    source: "Code source sur GitHub",
  },
};

const en: typeof fr = {
  meta: {
    title: "D&D craft · virtual tabletop for Dungeons & Dragons",
    description:
      "A live battle map with fog of war, a bestiary of 900+ monsters, character tools, sound and lights for your D&D games.",
  },
  hero: {
    title: "Your whole game, on one screen.",
    lede: "D\u00a0&\u00a0D craft is a virtual tabletop for game masters: a battle map with fog of war, a bestiary of more than 900 monsters, character creation, sound and lights. It runs in the browser, and it's open source.",
    primary: "Start a game",
    secondary: "Browse the bestiary",
    note: "Every token move is synced live across screens.",
    caption: "Illustration of the interface, with example content.",
  },
  board: {
    label:
      "D&D craft battle map: three heroes lit by a torch, an aboleth at the edge of the fog of war, and the game master's brush revealing the room.",
    session: "The drowned crypt · session 4",
    online: "3 online",
    monster: "Aboleth",
    stats: "HP 98/135 · AC 17 · CR 10",
    sound: "Ambience: damp cave",
    brush: "Reveal",
  },
  features: {
    title: "Everything a game master juggles, in one place.",
    intro:
      "Prepare the session, run the fight and hold the mood without switching tabs or tools.",
    items: [
      {
        icon: "map",
        title: "Battle map",
        text: "Draggable tokens, fog of war you paint away, zoom, background images and fullscreen.",
      },
      {
        icon: "dragon",
        title: "Bestiary",
        text: "More than 900 monsters (French edition), filterable by name, with HP, AC and CR at a glance.",
        link: { href: "/monsters", label: "Open the bestiary" },
      },
      {
        icon: "heart",
        title: "Living tokens",
        text: "Hit points, size, player visibility and a context menu on every token.",
      },
      {
        icon: "hero",
        title: "Characters",
        text: "A step-by-step builder: race, class, background, ability scores, skills, spells, equipment.",
        link: { href: "/character/edit", label: "Build a character" },
      },
      {
        icon: "swords",
        title: "Weapons and armor",
        text: "39 weapons and 14 armors with price, damage, weight and properties, like the smith's counter.",
        link: { href: "/weapons", label: "See the weapons" },
      },
      {
        icon: "music",
        title: "Sound",
        text: "Your own libraries, Freesound search and effects fired from a MIDI controller.",
      },
      {
        icon: "light",
        title: "Lights",
        text: "Lighting effects driven through Lumia Stream and WLED, in step with the scene.",
      },
      {
        icon: "scroll",
        title: "Campaigns",
        text: "Several games, several sessions per game, and one click to switch between them.",
      },
    ],
  },
  table: {
    title: "The game spills off the screen.",
    intro:
      "Plug in the gear you already own: D&D craft talks to your printer, your pads and your lights.",
    ticket: {
      name: "Aboleth",
      kind: "Large aberration, lawful evil",
      rows: [
        ["Armor class", "17"],
        ["Hit points", "135"],
        ["Challenge", "10"],
      ],
      foot: "Printed from the bestiary",
    },
    pads: ["Rain", "Tavern", "Battle", "Thunder", "Forest", "Crypt", "Dragon", "Silence"],
    light: "Campfire",
    objects: [
      {
        title: "Thermal printer",
        text: "The monster's stat block comes out on paper, right next to the GM screen.",
      },
      {
        title: "MIDI controller",
        text: "One pad, one sound: effects fire without taking your eyes off the map.",
      },
      {
        title: "Lumia Stream and WLED",
        text: "The room turns ember red when the dragon walks in.",
      },
    ],
  },
  quiz: {
    title: "No idea who to play? Twelve questions will tell you.",
    text: "The quiz matches your answers to a race and a class, then the character builder takes over.",
    cta: "Take the quiz",
    progress: "Question 1 of 12",
    question: "How would you rather spend your weekend?",
    answers: [
      "Hiking and nature photography",
      "In a café, swapping stories",
      "Exploring unfamiliar neighbourhoods",
      "In my workshop, tinkering",
    ],
    note: "The quiz itself is in French.",
  },
  cta: {
    title: "Create a game, invite the table.",
    text: "Sign in, create your game and its first session: the dashboard takes it from there.",
    signIn: "Sign in",
    signUp: "Create an account",
    source: "Source code on GitHub",
  },
};

export const copy = { fr, en };
export type Copy = typeof fr;
