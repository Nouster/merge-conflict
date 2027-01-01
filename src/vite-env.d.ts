/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_APP_ENV?: "production" | "develop";
  readonly VITE_COMMIT?: string;
}

declare module "virtual:fiches" {
  export interface FicheData {
    mot: string;
    titre: string;
    niveau: number;
    voirAussi: string[];
    docs: { titre: string; url: string }[];
    sections: { titre: string; html: string }[];
    /** #214 Les 2 affirmations vrai/faux (HTML) et la phrase de la fiche qui porte la réponse (texte brut). */
    defis: { affirmation: string; reponse: "vrai" | "faux"; explication: string }[];
    pasAPas: import("./pasapascore").PasAPas | null;
  }
  const fiches: Record<string, Record<string, FicheData>>;
  export default fiches;
  /** Les textes (sections, défis, pas à pas) sont vides tant que `loadFiches` n'a pas abouti. */
  export const loadFiches: () => Promise<void>;
  export const fichesLoaded: () => boolean;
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
