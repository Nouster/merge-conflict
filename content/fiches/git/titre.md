---
mot: "TITRE"
titre: "Titre du commit"
niveau: 1
voir_aussi: ["CORPS", "MESSAGE"]
docs:
  - titre: "Documentation Git – Titre du commit"
    url: https://git-scm.com/docs/git-commit
defis:
  - affirmation: "Le titre et le corps se suivent sans ligne vide."
    reponse: faux
    explication: "Une ligne vide les sépare."
    phrase: "Écrire un titre vague comme « fix »."
  - affirmation: "`git log --oneline` n'affiche que le titre."
    reponse: vrai
    explication: "Le titre résume le changement en peu de mots."
    phrase: "Le titre résume le changement en peu de mots."
---

## Définition

Le **titre** est la **première ligne** du message de commit, courte, séparée de la suite par une ligne vide.

## Analogie

La une d'un article.

## En pratique

```bash
git commit -m "Ajoute la remise au panier"
git log --oneline
```

## Pièges courants

- Écrire un titre vague comme « fix ».
- Coller tout le détail sur la première ligne.

## À retenir

- Le titre résume le changement en peu de mots.
- Il vise environ 50 caractères.
