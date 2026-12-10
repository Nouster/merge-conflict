---
mot: ORPHAN
titre: Branche orpheline
niveau: 3
voir_aussi: [BRANCHE, PARENT, DEPOT, CHECKOUT]
docs:
  - titre: Documentation Git – git checkout
    url: https://git-scm.com/docs/git-checkout
defis:
  - affirmation: "Une branche orpheline part du dernier commit de `main`."
    reponse: faux
    explication: "Elle démarre sans aucun parent : son historique est vide."
    phrase: "Oublier de vider les fichiers : ceux de la branche précédente restent dans l'index."
  - affirmation: "`git switch --orphan` crée une branche sans historique."
    reponse: vrai
    explication: "Elle sert par exemple à publier un site statique."
    phrase: "Cas typique : une branche de site publié."
---

## Définition

Une **branche orpheline** (`--orphan`) **n'a aucun parent** : son historique démarre à zéro, sans lien avec le reste du dépôt. On l'utilise pour une branche indépendante, comme `gh-pages`.

## Analogie

Un nouveau cahier dans le même classeur, sans rapport avec les anciens.

## En pratique

```bash
git switch --orphan gh-pages
git rm -rf .                         # on repart d'un dossier vide
echo "<h1>Site</h1>" > index.html
git add index.html && git commit -m "Premier commit du site"
```

## Pièges courants

- Oublier de vider les fichiers : ceux de la branche précédente restent dans l'index.
- Chercher à la fusionner avec `main` sans option : « refusing to merge unrelated histories ».

## À retenir

- Aucun parent, historique indépendant.
- Cas typique : une branche de site publié.
