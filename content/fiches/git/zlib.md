---
mot: "ZLIB"
titre: "Compression zlib"
niveau: 3
voir_aussi: [LOOSE, DELTA]
docs:
  - titre: "Documentation Git – Compression zlib"
    url: https://git-scm.com/docs/pack-format
defis:
  - affirmation: "Les objets de Git sont chiffrés par zlib."
    reponse: faux
    explication: "Ils sont seulement compressés."
    phrase: "Ouvrir un objet avec un éditeur."
  - affirmation: "`cat-file` les décompresse."
    reponse: vrai
    explication: "Les objets sont compressés."
    phrase: "Les objets sont compressés."
---

## Définition

**zlib** est la **bibliothèque de compression** employée pour les objets Git.

## Analogie

Une valise sous vide.

## En pratique

```bash
git config core.compression 9
```

## Pièges courants

- Ouvrir un objet avec un éditeur.
- Croire que compresser chiffre.

## À retenir

- Les objets sont compressés.
- Le niveau se règle.
