---
mot: MYERS
titre: Algorithme de Myers
niveau: 1
voir_aussi: []
docs:
- titre: Documentation Algorithme de Myers
  url: https://git-scm.com/docs/git-diff
defis:
- affirmation: Par défaut, git diff compare les fichiers avec l'algorithme de Myers.
  reponse: vrai
  explication: Myers est l'algorithme par défaut.
  phrase: Myers est l'algorithme par défaut
- affirmation: L'algorithme de Myers donne toujours le diff le plus lisible.
  reponse: faux
  explication: Patience ou histogram font parfois mieux.
  phrase: 'Croire que le diff le plus court est le plus lisible : patience ou histogram font parfois mieux.'
---

## Définition

L'algorithme de Myers **cherche le plus petit ensemble de lignes à ajouter et retirer**. Git l'utilise par défaut pour produire un diff court.

## Analogie

Corriger un texte en rayant et ajoutant le moins de mots possible.

## En pratique

```bash
# algorithme par défaut
git diff --diff-algorithm=myers
# autres choix
git diff --diff-algorithm=patience
git diff --diff-algorithm=histogram
```

## Pièges courants

- Croire que le diff le plus court est le plus lisible : patience ou histogram font parfois mieux.
- Penser que Git stocke ces diffs : un commit enregistre un instantané, le diff est calculé à la demande.

## À retenir

- Myers est l'algorithme par défaut
- On peut en choisir un autre
