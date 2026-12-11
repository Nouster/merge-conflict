---
mot: SUBMODULE
titre: Sous-module
niveau: 3
voir_aussi: [CLONE, DEPOT, REMOTE]
docs:
  - titre: Documentation Git – git submodule
    url: https://git-scm.com/docs/git-submodule
  - titre: Pro Git – Sous-modules
    url: https://git-scm.com/book/fr/v2/Utilitaires-Git-Sous-modules
defis:
  - affirmation: "Sans `--recurse-submodules`, le dossier d'un sous-module est vide après le clone."
    reponse: vrai
    explication: "Il faut aussi récupérer les sous-modules."
    phrase: "Cloner sans `--recurse-submodules` : le dossier du sous-module est vide."
  - affirmation: "Un sous-module suit toujours la dernière version de son dépôt."
    reponse: faux
    explication: "Il est figé sur un commit précis."
    phrase: "Un dépôt dans un dépôt, figé sur un commit."
---

## Définition

Un **sous-module** inclut un dépôt Git **dans** un autre, figé sur un commit précis. Le dépôt parent ne stocke que l'URL et l'identifiant du commit. Utile pour partager une bibliothèque entre projets, mais source de confusion : il faut penser à les initialiser et à les mettre à jour.

## Analogie

Une boîte scellée dans un carton de déménagement : elle voyage avec le reste, mais son contenu a son propre inventaire.

## En pratique

```bash
git submodule add https://github.com/equipe/commun.git lib/commun
git commit -m "chore: ajoute le sous-module commun"
git clone --recurse-submodules https://github.com/equipe/projet.git
git submodule update --init --recursive   # après un clone classique
```

## Pièges courants

- Cloner sans `--recurse-submodules` : le dossier du sous-module est vide.
- Modifier le sous-module sans commiter dans le parent le nouvel identifiant.
- Utiliser des sous-modules là où un gestionnaire de dépendances (Maven) suffirait.

## À retenir

- Un dépôt dans un dépôt, figé sur un commit.
- `--recurse-submodules` au clone.
- Souvent mieux : une dépendance Maven ou npm.
