import Dexie from "dexie";
export type Note = {
  id: string;
  title: string;
  body: string;
  links: string[];
  hidden: string[];
  star: boolean;
  updated: number;
  pos: number[];
};
const db = new Dexie("MindWeave");
db.version(1).stores({ books: "id" });
export const books = db.table<{ id: string; notes: Note[] }, string>("books");
export function fresh(
  id: string,
  pos: number[],
  title = "",
  body = "",
  links: string[] = [],
): Note {
  return {
    id,
    title,
    body,
    links,
    pos,
    hidden: [],
    updated: Date.now(),
    star: false,
  };
}
export function random(seed: number) {
  return () =>
    (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296;
}
const topics = [
  [
    "Mémoire associative",
    85,
    -7,
    0,
    "Une odeur de café suffit parfois à faire revenir une cuisine entière. Un indice sensoriel réactive des souvenirs liés entre eux.",
    "Association libre|Indices sensoriels|Madeleine de Proust|Rappel actif|Contexte",
  ],
  [
    "Attention",
    -168,
    -164,
    -62,
    "Quand je cherche un visage dans la foule, mon regard privilégie les traits familiers. Que reste-t-il hors du champ de mon attention ?",
    "Vision périphérique|Concentration|Distraction|Vigilance|Filtrage",
  ],
  [
    "Apprentissage",
    -126,
    -114,
    42,
    "Espacer les séances et tenter de retrouver une information avant de la relire facilite sa mémorisation.",
    "Répétition espacée|Quiz|Pratique|Retour critique|Transmission",
  ],
  [
    "Perception",
    -309,
    -97,
    22,
    "Notre perception combine les signaux des sens et nos attentes. Une même forme peut être lue de plusieurs façons.",
    "Illusions|Couleurs|Contraste|Perspective|Profondeur",
  ],
  [
    "Design",
    -328,
    -38,
    80,
    "Un bon écran donne une hiérarchie aux choix. Tester une version monochrome avant de choisir les couleurs.",
    "Typographie|Espace blanc|Grille|Accessibilité|Interface",
  ],
  [
    "Créativité",
    -269,
    9,
    -8,
    "Relier des idées issues de disciplines différentes ouvre de nouvelles pistes. Garder un carnet des associations inattendues.",
    "Analogie|Dessin|Improvisation|Contraintes|Inspiration",
  ],
  [
    "Pensée visuelle",
    -202,
    -34,
    -98,
    "Tracer les liens entre les idées permet de repérer les zones denses et les questions encore isolées.",
    "Cartographie|Schéma|Graphe|Visualisation|Symboles",
  ],
  [
    "Langage",
    259,
    -18,
    -32,
    "Les mots nous servent à organiser une expérience et à la transmettre. Comment une métaphore change-t-elle notre lecture ?",
    "Métaphore|Récit|Syntaxe|Vocabulaire|Traduction",
  ],
  [
    "Émotions",
    261,
    70,
    68,
    "Une émotion intense peut rendre un souvenir particulièrement vif sans en garantir la précision.",
    "Joie|Surprise|Empathie|Nostalgie|Motivation",
  ],
  [
    "Sommeil",
    166,
    104,
    17,
    "Comparer les souvenirs notés au réveil avec ceux dont je me souviens encore le soir.",
    "Rêves|Repos|Sieste|Rythme circadien|Consolidation",
  ],
  [
    "Neurosciences",
    139,
    113,
    90,
    "Les connexions entre neurones évoluent avec nos expériences. Cette capacité de changement participe à l’apprentissage.",
    "Plasticité|Synapses|Hippocampe|Cortex|Neurones",
  ],
  [
    "Musique",
    240,
    124,
    -78,
    "Quelques notes peuvent faire surgir un lieu ou une époque. Étudier le rôle de la répétition dans cette association.",
    "Harmonie|Mélodie|Écoute|Tempo|Silence",
  ],
  [
    "Intelligence artificielle",
    12,
    146,
    20,
    "Une représentation vectorielle rapproche des textes de sens voisin. Tester les ambiguïtés et contrôler les liens proposés.",
    "Embeddings|Classification|Modèles|Réseaux de neurones|Sémantique",
  ],
  [
    "Algorithmes",
    52,
    194,
    -80,
    "Un parcours en largeur explore un graphe par distance croissante depuis le point de départ.",
    "Parcours|Tri|Recherche|Complexité|Récursion",
  ],
  [
    "Systèmes",
    97,
    202,
    25,
    "Dans un réseau, la structure des interactions influence le comportement de l’ensemble.",
    "Émergence|Boucles|Rétroaction|Complexité collective|Équilibre",
  ],
  [
    "Connaissances",
    4,
    247,
    -17,
    "Écrire une idée par note pour faciliter les liens et les réutilisations dans plusieurs projets.",
    "Index|Notes atomiques|Sources|Archives|Synthèse",
  ],
] as const;
export function demo() {
  const r = random(45);
  const notes = topics.map(([t, x, y, z, b, l], i) =>
    fresh(
      String(i),
      [x, y, z],
      t,
      b +
        "\n\n## Pistes à explorer\n\n- " +
        l.split("|").join("\n- ") +
        "\n\n## Question\n\nQuel exemple de ma vie quotidienne illustre ce phénomène ?",
      [
        "1 2 6 7 8 9 10 12",
        "2 3 6",
        "6 12",
        "4 5 6",
        "5 6",
        "6 12 15",
        "12",
        "8 11",
        "9 11",
        "10 11 14",
        "11 12 14",
        "",
        "13 14 15",
        "14 15",
        "15",
        "",
      ][i]
        .split(" ")
        .filter(Boolean),
    ),
  );
  notes.forEach((n, i) => {
    n.updated = 100 - i;
    n.star = i % 5 === 0;
    const [x, y, z] = n.pos;
    for (let j = 0; j < (i < 8 ? 15 : 14); j++) {
      const angle = j * 2.4 + i,
        d = 25 + r() * 86,
        t = topics[i][5].split("|")[j % 5],
        k = Math.floor(j / 5);
      const title = [t, t + " · Exercice", t + " · Recherche"][k];
      const question = [
        "Comment définir ce concept avec mes propres mots ?",
        "Observer un exemple pendant dix minutes. Décrire ce qui change, puis comparer avec une seconde observation.",
        "Quelles sources permettraient de vérifier cette idée ?",
      ][k];
      const a = fresh(
        i + "-" + j,
        [x + Math.cos(angle) * d, y + Math.sin(angle) * d, z + r() * 218 - 109],
        title,
        "## " +
          n.title +
          "\n\n" +
          topics[i][4] +
          "\n\n## " +
          t +
          "\n\n" +
          question,
        [n.id],
      );
      a.updated = 0;
      notes.push(a);
    }
  });
  return notes;
}
export function related(notes: Note[], n: Note) {
  return notes.filter((a) => a.links.includes(n.id) || n.links.includes(a.id));
}
export function words(s: string) {
  return new Set(
    s
      .toLowerCase()
      .match(/[\p{L}]{5,}/gu)
      ?.filter(
        (w) =>
          ![
            "cette",
            "comme",
            "entre",
            "aussi",
            "leurs",
            "quelle",
            "notes",
            "comment",
            "plusieurs",
            "pistes",
            "explorer",
            "question",
            "exemple",
            "quotidienne",
            "illustre",
            "phénomène",
          ].includes(w),
      ) || [],
  );
}
