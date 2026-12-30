// #748 Les logos officiels des technos du Daily (origines et licences : THIRD_PARTY_NOTICES.md). Jamais redessinés.
import bash from "./logos/daily/bash.svg?inline";
import css from "./logos/daily/css.svg?inline";
import go from "./logos/daily/go.svg?inline";
import html from "./logos/daily/html.svg?inline";
import java from "./logos/daily/java.svg?inline";
import js from "./logos/daily/js.svg?inline";
import php from "./logos/daily/php.svg?inline";
import python from "./logos/daily/python.svg?inline";
import react from "./logos/daily/react.svg?inline";
import rust from "./logos/daily/rust.svg?inline";
import { h } from "./dom";

const LOGOS: Record<string, string> = { html, css, js, react, python, java, php, bash, go, rust };

/** Le logo sur le fond sombre du jeu ; décoratif, le nom est toujours à côté ou lu par le lecteur d'écran. */
export const logo = (techno: string) => h("span", { class: "tl", "data-k": techno, "aria-hidden": "true" }, h("img", { src: LOGOS[techno], alt: "", draggable: "false" }));
