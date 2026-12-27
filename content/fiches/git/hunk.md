---
mot: "HUNK"
titre: "Bloc de diff"
niveau: 2
voir_aussi: [STAGED, SPLIT]
docs:
  - titre: "Documentation Git – Bloc de diff"
    url: https://git-scm.com/docs/git-add
defis:
  - affirmation: "Il faut ajouter un fichier entier ou rien."
    reponse: faux
    explication: "On peut ajouter un seul bloc."
    phrase: "Accepter tous les blocs sans les lire."
  - affirmation: "La touche `s` découpe un bloc."
    reponse: vrai
    explication: "`git add -p` trie bloc par bloc."
    phrase: "`git add -p` trie bloc par bloc."
---

## Définition

Un **hunk** est un **bloc de lignes modifiées** voisines dans un diff.

## Analogie

Une tranche d'un gâteau que l'on peut servir à part.

## En pratique

```bash
git add -p
git diff
```

## Pièges courants

- Accepter tous les blocs sans les lire.
- Mélanger deux sujets dans un commit alors qu'on peut trier.

## À retenir

- `git add -p` trie bloc par bloc.
- Un bloc commence par `@@`.
