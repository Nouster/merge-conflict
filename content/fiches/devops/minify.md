---
mot: MINIFY
titre: "Minification"
niveau: 3
voir_aussi: [MODULE, PHASE, SNAPSHOT]
docs:
  - titre: "MDN – Minification"
    url: https://developer.mozilla.org/en-US/docs/Glossary/Minification
defis:
  - affirmation: "La minification réduit la taille des fichiers."
    reponse: vrai
    explication: "La page se charge plus vite."
    phrase: "Fichiers plus petits."
  - affirmation: "La minification empêche de lire le code."
    reponse: faux
    explication: "Sans source map, déboguer la prod devient pénible."
    phrase: "Minifier ne protège pas le code : il reste lisible avec de la patience."
---

## Définition

**Minifier** réduit un fichier en supprimant espaces, commentaires et noms longs. La page se charge plus vite.

## Analogie

Écrire un SMS en abrégé.

## En pratique

```bash
npx terser app.js -o app.min.js --compress --mangle
```

## Pièges courants

- Minifier ne protège pas le code : il reste lisible avec de la patience.
- Sans source map, déboguer la prod devient pénible.

## À retenir

- Fichiers plus petits.
- Fait au build.
