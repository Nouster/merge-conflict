---
mot: REWORD
titre: reword
niveau: 3
voir_aussi: [SQUASH, DROP, AMEND, MESSAGE]
docs:
  - titre: Documentation Git – git rebase
    url: https://git-scm.com/docs/git-rebase
defis:
  - affirmation: "`reword` change le contenu du commit."
    reponse: faux
    explication: "Il ne change que son message : le contenu reste le même."
    phrase: "Croire que le hash ne change pas : le message fait partie du commit."
  - affirmation: "Le hash d'un commit reformulé change quand même."
    reponse: vrai
    explication: "Le message fait partie de ce qui est haché."
    phrase: "`r` à la place de `pick`."
---

## Définition

**`reword`** est une action du **rebase interactif** : elle **garde le commit tel quel** et ouvre l'éditeur pour **réécrire son message**. On l'écrit `r` dans la liste, à la place de `pick`.

## Analogie

Corriger la légende d'une photo sans changer la photo.

## En pratique

```bash
git rebase -i HEAD~3
# pick a1b2c3d Ajoute le panier
# reword e4f5a6b fix        <-- on remplace pick par reword
# pick 9c8d7e6 Ajoute les tests
```

## Pièges courants

- Croire que le hash ne change pas : le message fait partie du commit.
- Reformuler un commit déjà poussé : il faut forcer le push.

## À retenir

- Seul le message change.
- `r` à la place de `pick`.
