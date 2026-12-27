---
mot: "POP"
titre: "git stash pop"
niveau: 3
voir_aussi: [DROP, RECOVER]
docs:
  - titre: "Documentation Git – git stash pop"
    url: https://git-scm.com/docs/git-stash
defis:
  - affirmation: "`pop` supprime la remise même en conflit."
    reponse: faux
    explication: "Elle est conservée."
    phrase: "Faire `pop` sur la mauvaise branche."
  - affirmation: "`apply` la garde toujours."
    reponse: vrai
    explication: "En cas de conflit, elle est gardée."
    phrase: "En cas de conflit, elle est gardée."
---

## Définition

**`pop`** **réapplique la dernière remise et la supprime**.

## Analogie

Reprendre le dossier posé sur la pile.

## En pratique

```bash
git stash pop
git stash pop --index
```

## Pièges courants

- Faire `pop` sur la mauvaise branche.
- Croire la remise perdue après un conflit.

## À retenir

- En cas de conflit, elle est gardée.
- `--index` restaure l'index.
