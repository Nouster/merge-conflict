---
mot: "TAR"
titre: "Archive tar"
niveau: 2
voir_aussi: [ASSET, TAGS]
docs:
  - titre: "Documentation Git – Archive tar"
    url: https://git-scm.com/docs/git-archive
defis:
  - affirmation: "Une archive `git archive` contient le dossier `.git`."
    reponse: faux
    explication: "Elle ne le contient pas."
    phrase: "Croire que l'archive contient l'historique."
  - affirmation: "GitHub propose des archives `.tar.gz`."
    reponse: vrai
    explication: "`git archive` exporte les fichiers d'un commit."
    phrase: "`git archive` exporte les fichiers d'un commit."
---

## Définition

**tar** est un format qui **réunit des fichiers** en une archive, souvent compressée ensuite.

## Analogie

Le carton où l'on range tout avant de le fermer.

## En pratique

```bash
git archive --format=tar.gz -o src.tar.gz v1.0
```

## Pièges courants

- Croire que l'archive contient l'historique.
- Y inclure des secrets non ignorés.

## À retenir

- `git archive` exporte les fichiers d'un commit.
- L'historique n'y est pas.
