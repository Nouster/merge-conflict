---
mot: DROP
titre: drop
niveau: 3
voir_aussi: [REWORD, SQUASH, REFLOG, REVERT]
docs:
  - titre: Documentation Git – git rebase
    url: https://git-scm.com/docs/git-rebase
defis:
  - affirmation: "`drop` supprime définitivement le commit de la mémoire de Git."
    reponse: faux
    explication: "Il disparaît de la branche, mais `reflog` permet encore de le retrouver."
    phrase: "Supprimer une ligne par erreur : le commit disparaît sans avertissement."
  - affirmation: "Effacer une ligne de la liste d'un rebase interactif équivaut à `drop`."
    reponse: vrai
    explication: "Le commit n'est pas rejoué."
    phrase: "`reflog` pour le retrouver."
---

## Définition

**`drop`** est une action du **rebase interactif** qui **supprime un commit de la branche** : il n'est pas rejoué. On l'écrit `d`. Pour une suppression visible et sûre, on lui préfère `revert`.

## Analogie

Barrer un paragraphe du brouillon avant l'impression.

## En pratique

```bash
git rebase -i HEAD~4
# pick  a1b2c3d Ajoute le panier
# drop  e4f5a6b Essai raté
# pick  9c8d7e6 Ajoute les tests
```

## Pièges courants

- Supprimer une ligne par erreur : le commit disparaît sans avertissement.
- Utiliser `drop` sur une branche partagée : les collègues gardent le commit.

## À retenir

- Le commit n'est pas rejoué.
- `reflog` pour le retrouver.
