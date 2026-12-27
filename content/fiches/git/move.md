---
mot: "MOVE"
titre: "Renommer ou déplacer"
niveau: 3
voir_aussi: [REPAIR, UNPIN]
docs:
  - titre: "Documentation Git – Renommer ou déplacer"
    url: https://git-scm.com/docs/git-branch
defis:
  - affirmation: "Renommer une branche locale renomme la distante."
    reponse: faux
    explication: "Il faut pousser le nouveau nom."
    phrase: "Renommer une branche partagée sans prévenir."
  - affirmation: "`git mv` déplace un fichier suivi."
    reponse: vrai
    explication: "`-m` renomme une branche."
    phrase: "`-m` renomme une branche."
---

## Définition

**Move** **renomme ou déplace** : branche, fichier ou worktree.

## Analogie

Changer l'étiquette d'un dossier.

## En pratique

```bash
git branch -m vieux neuf
git mv a.js b.js
```

## Pièges courants

- Renommer une branche partagée sans prévenir.
- Écraser une branche avec `-M`.

## À retenir

- `-m` renomme une branche.
- La branche distante reste à part.
