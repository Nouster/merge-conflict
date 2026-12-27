---
mot: BUNDLE
titre: "Bundle"
niveau: 1
voir_aussi: [VERIFY, COMPILE, LINTER]
docs:
  - titre: "vite.dev – Bundle"
    url: https://vite.dev/guide/build
defis:
  - affirmation: "Un bundle réunit des modules pour le navigateur."
    reponse: vrai
    explication: "Le navigateur fait ainsi moins de requêtes."
    phrase: "Des modules réunis pour le navigateur."
  - affirmation: "Un seul gros fichier charge toujours plus vite."
    reponse: faux
    explication: "Importer toute une bibliothèque pour une fonction alourdit le résultat."
    phrase: "Un seul gros fichier n'est pas toujours mieux : il ralentit le premier affichage."
---

## Définition

Un **bundle** regroupe de nombreux modules en peu de fichiers. Le navigateur fait ainsi moins de requêtes.

## Analogie

Un seul carton au lieu de cent enveloppes.

## En pratique

```bash
npx vite build   # écrit les bundles dans dist/
```

## Pièges courants

- Un seul gros fichier n'est pas toujours mieux : il ralentit le premier affichage.
- Importer toute une bibliothèque pour une fonction alourdit le résultat.

## À retenir

- Des modules réunis pour le navigateur.
- On le découpe et on le minifie.
