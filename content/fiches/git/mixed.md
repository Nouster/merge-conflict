---
mot: "MIXED"
titre: "reset --mixed"
niveau: 3
voir_aussi: [SOFT, HARD]
docs:
  - titre: "Documentation Git – reset --mixed"
    url: https://git-scm.com/docs/git-reset
defis:
  - affirmation: "`reset --mixed` écrase les fichiers."
    reponse: faux
    explication: "Il les conserve."
    phrase: "Croire que les modifications sont perdues."
  - affirmation: "On peut ensuite recomposer les commits."
    reponse: vrai
    explication: "C'est le mode par défaut."
    phrase: "C'est le mode par défaut."
---

## Définition

**`--mixed`**, le mode par défaut, **réinitialise l'index** et garde les fichiers.

## Analogie

Sortir les articles du panier sans les jeter.

## En pratique

```bash
git reset HEAD~1
git status
```

## Pièges courants

- Croire que les modifications sont perdues.
- Oublier que les nouveaux fichiers deviennent non suivis.

## À retenir

- C'est le mode par défaut.
- Les fichiers restent modifiés.
