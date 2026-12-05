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
  }
  const fiches: Record<string, Record<string, FicheData>>;
  export default fiches;
}
