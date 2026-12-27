---
mot: "ASSET"
titre: "Fichier de release"
niveau: 2
voir_aussi: [PRERELEASE, SBOM]
docs:
  - titre: "Documentation GitHub – Fichier de release"
    url: https://cli.github.com/manual/gh_release_upload
defis:
  - affirmation: "Un asset est un commit caché."
    reponse: faux
    explication: "C'est un fichier joint."
    phrase: "Mettre de gros binaires dans le dépôt plutôt qu'en asset."
  - affirmation: "GitHub joint les sources automatiquement."
    reponse: vrai
    explication: "Il est attaché à la release."
    phrase: "Il est attaché à la release."
---

## Définition

Un **asset** est un **fichier joint** à une release, comme un exécutable.

## Analogie

La boîte livrée avec la notice.

## En pratique

```bash
gh release upload v1.0.0 app.zip
gh release download v1.0.0
```

## Pièges courants

- Mettre de gros binaires dans le dépôt plutôt qu'en asset.
- Publier un fichier sans somme de contrôle.

## À retenir

- Il est attaché à la release.
- Il n'entre pas dans l'historique Git.
