---
mot: "LIST"
titre: "Option --list"
niveau: 2
voir_aussi: [TAG, STASH]
docs:
  - titre: "Documentation Git – Option --list"
    url: https://git-scm.com/docs/git-tag
defis:
  - affirmation: "`git config --list` modifie la configuration."
    reponse: faux
    explication: "Cette option ne fait qu'afficher."
    phrase: "Créer un tag par erreur en oubliant l'option avec un motif."
  - affirmation: "On peut filtrer les tags par motif."
    reponse: vrai
    explication: "`git tag --list` accepte un motif."
    phrase: "`git tag --list` accepte un motif."
---

## Définition

**`--list`** demande à une commande d'**afficher** les éléments au lieu d'en créer ou d'en modifier.

## Analogie

Consulter le registre sans rien y écrire.

## En pratique

```bash
git tag --list "v1.*"
git stash list
git config --list
```

## Pièges courants

- Créer un tag par erreur en oubliant l'option avec un motif.
- Croire que toutes les commandes l'écrivent avec des tirets.

## À retenir

- `git tag --list` accepte un motif.
- `git stash list` s'écrit sans tirets.
