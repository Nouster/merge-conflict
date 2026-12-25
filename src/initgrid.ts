// #174 La grille de git init, sans dépendance au DOM : lue par le tutoriel et par les tests.
import type { Grid } from "./types";

export const INIT_GRID: Grid = {
  id: "init",
  theme: "init",
  level: 1,
  title: "git init",
  width: 7,
  height: 7,
  mystery: {
    answer: "INIT",
    clue: "La toute première commande d'un dépôt.",
    fact: "git init crée le dossier caché .git : tout l'historique du projet vivra dedans.",
    cells: [
      [1, 5],
      [4, 4],
      [2, 4],
      [2, 5],
    ],
  },
  // Dans l'ordre du tutoriel : après chaque mot, la partie passe au suivant
  words: [
    { number: 1, dir: "across", row: 2, col: 0, answer: "COMMIT", clue: "Enregistre un instantané de ton travail dans l'historique.", fact: "Chaque commit porte un identifiant unique, calculé à partir de son contenu : c'est le hash qu'on voit dans git log." },
    { number: 2, dir: "down", row: 0, col: 5, answer: "GIT", clue: "Le gestionnaire de versions créé par Linus Torvalds.", fact: "Linus Torvalds a écrit la première version de Git en 2005, en une dizaine de jours, pour gérer le noyau Linux." },
    { number: 4, dir: "across", row: 4, col: 1, answer: "BRANCH", clue: "Ligne de développement parallèle, à côté de main.", fact: "Créer une branche dans Git est quasi instantané : ce n'est qu'un petit fichier qui pointe vers un commit." },
    // #487 Juste avant MERGE, qui relie alors 3 mots trouvés : un octopus merge
    { number: 5, dir: "across", row: 6, col: 1, answer: "HEAD", clue: "Pointeur vers le commit sur lequel tu travailles.", fact: "Quand HEAD pointe sur un commit et plus sur une branche, on parle de « detached HEAD »." },
    { number: 3, dir: "down", row: 2, col: 2, answer: "MERGE", clue: "Réunir deux branches en une seule.", fact: "Quand deux branches modifient la même ligne, Git ne choisit pas : c'est un conflit, à résoudre à la main." },
  ],
};
