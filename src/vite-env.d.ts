/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_APP_ENV?: "production" | "develop";
  readonly VITE_COMMIT?: string;
}
