// Les réponses sont en anglais, sauf celles de cette liste (badge « FR » devant la définition).
// Module sans DOM : testé par scripts/lib/lang.test.mjs.
export const FRENCH_ANSWERS: ReadonlySet<string> = new Set(
  ("ADMINISTRER APPROBATION BETAIL BLOC BOUCLE CIBLER COMPTE DECLARER DOSSIER FICHIER GOUVERNANCE GROUPE HOTE IMPERATIF IMPLICITE " +
    "INVENTAIRE MOTIF PREFIXE RECONSTRUIRE RECREER RELECTURE REMPLACER REUTILISABLE SQUELETTE SURCHARGER TACHE TRACABLE " +
    "VERIFIER VERROUILLER VERSIONNER").split(" "),
);

/** HTML du badge à placer devant la définition ; vide pour une réponse en anglais. */
export const langBadge = (answer: string): string =>
  FRENCH_ANSWERS.has(answer) ? '<span class="lang-fr" role="img" aria-label="réponse en français" title="Réponse en français">FR</span> ' : "";
