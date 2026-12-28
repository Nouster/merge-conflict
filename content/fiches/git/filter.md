---
mot: FILTER
titre: "Filtres Git"
niveau: 3
voir_aussi: [SECRET, FORCEPUSH]
docs:
  - titre: git-filter-repo – Documentation
    url: https://github.com/newren/git-filter-repo
defis:
  - affirmation: "`git filter-repo` ne touche qu'à la dernière version des fichiers."
    reponse: faux
    explication: "Il réécrit tout l'historique : chaque commit concerné a un nouveau hash."
    phrase: "Le lancer sur un dépôt partagé sans prévenir : plus personne ne pourra pousser."
  - affirmation: "Après un filter-repo, toute l'équipe doit recloner."
    reponse: vrai
    explication: "Les anciens hash n'existent plus."
    phrase: "Toute l'équipe doit recloner."
---

## Définition

Un **filtre** transforme un fichier à l'entrée et à la sortie du dépôt (`clean`, `smudge`), et `git clone --filter` allège un clone. **`git filter-repo`**, outil à part, **réécrit tout l'historique** pour en retirer un fichier ou un secret.

## Analogie

Reprendre un livre entier pour retirer un chapitre, en renumérotant toutes les pages.

## En pratique

```bash
git filter-repo --path secrets.env --invert-paths    # retire le fichier de tout l'historique
git push --force-with-lease origin main               # nécessaire, car tous les hash changent
```

## Pièges courants

- Le lancer sur un dépôt partagé sans prévenir : plus personne ne pourra pousser.
- Croire qu'un secret retiré est sûr : s'il est déjà public, il faut le changer.

## À retenir

- Réécrit tout l'historique.
- Toute l'équipe doit recloner.
