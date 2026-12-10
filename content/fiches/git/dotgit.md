---
mot: DOTGIT
titre: Dossier .git
niveau: 1
voir_aussi: [DEPOT, RACINE, INIT, CLONE]
docs:
  - titre: Pro Git – Les tripes de Git
    url: https://git-scm.com/book/fr/v2/Les-tripes-de-Git-Plomberie-et-porcelaine
defis:
  - affirmation: "Supprimer le dossier `.git` ne supprime que la configuration."
    reponse: faux
    explication: "Il contient tout l'historique : le supprimer le détruit."
    phrase: "Le supprimer par erreur : tout l'historique local disparaît."
  - affirmation: "Le dossier `.git` est créé par `git init` ou `git clone`."
    reponse: vrai
    explication: "Il se trouve à la racine du dépôt."
    phrase: "Créé par `git init` ou `git clone`."
---

## Définition

Le dossier caché **`.git`** est le **cœur du dépôt** : il contient tout l'historique, les branches et la configuration. Sans lui, un dossier n'est plus un dépôt Git.

## Analogie

Les archives d'une mairie, rangées au sous-sol : les documents du jour sont dehors, l'histoire est dedans.

## En pratique

```bash
ls -a                     # . .. .git index.html
du -sh .git               # taille de l'historique
```

## Pièges courants

- Le supprimer par erreur : tout l'historique local disparaît.
- Le modifier à la main : Git le gère seul.

## À retenir

- Contient tout l'historique.
- Créé par `git init` ou `git clone`.
