---
mot: REMOTE
titre: Dépôt distant
niveau: 2
voir_aussi: [ORIGIN, FETCH, PUSH, FORK, UPSTREAM]
docs:
  - titre: Documentation Git – git remote
    url: https://git-scm.com/docs/git-remote
defis:
  - affirmation: "`git remote -v` affiche les dépôts distants et leurs URL."
    reponse: vrai
    explication: "Pratique pour vérifier où l'on pousse."
    phrase: "`git remote -v` pour vérifier."
  - affirmation: "Un dépôt distant se met à jour tout seul dans ton dépôt local."
    reponse: faux
    explication: "Il faut `fetch`."
    phrase: "Croire qu'un distant est mis à jour automatiquement : il faut `fetch`."
---

## Définition

Un **dépôt distant** (*remote*) est une autre copie du dépôt, en général sur un serveur (GitHub, GitLab), enregistrée sous un **nom**. `origin` est celui d'où l'on a cloné. On peut en avoir plusieurs, par exemple `upstream` pour le projet d'origine d'un fork.

## Analogie

Les adresses enregistrées dans un carnet : « bureau », « maison », « parents ». On envoie et on reçoit selon le nom choisi.

## En pratique

```bash
git remote -v
git remote add upstream https://github.com/projet/original.git
git fetch upstream
git remote rename origin github
```

## Pièges courants

- Pousser vers le mauvais distant quand il y en a plusieurs.
- Laisser une URL avec un jeton d'accès en clair dans la configuration.
- Croire qu'un distant est mis à jour automatiquement : il faut `fetch`.

## À retenir

- Un distant = un nom + une URL.
- `origin` par défaut ; dans un fork, `upstream` pour l'original (à ne pas confondre avec la branche suivie).
- `git remote -v` pour vérifier.
