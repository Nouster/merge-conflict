/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_APP_ENV?: "production" | "develop";
  readonly VITE_COMMIT?: string;
}

declare module "virtual:fiches" {
  export interface FicheData {
    mot: string;
    /** #526 Identifiant commun aux langues, quand ce n'est pas le mot lui-même. */
    notion?: string;
    titre: string;
    niveau: number;
    voirAussi: string[];
    docs: { titre: string; url: string }[];
    /** `pratique` : la section qui montre le code. */
    sections: { titre: string; html: string; pratique?: true }[];
    /** #214 Les 2 affirmations vrai/faux (HTML) et la phrase de la fiche qui porte la réponse (texte brut). */
    defis: { affirmation: string; reponse: "vrai" | "faux"; explication: string }[];
    pasAPas: import("./pasapascore").PasAPas | null;
  }
  /** langue ouverte → branche → mot → fiche. */
  const fiches: Partial<Record<import("./langcore").Lang, Record<string, Record<string, FicheData>>>>;
  export default fiches;
}

declare module "virtual:changelog" {
  export interface Release {
    version: string;
    titre: string;
    items: { kind: "feat" | "fix"; text: string }[];
  }
  const releases: Release[];
  export default releases;
}
