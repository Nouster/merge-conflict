---
mot: BUNDLE
titre: Bundle
niveau: 3
voir_aussi: [CLONE, PACKFILE, PUSH, DEPOT]
docs:
  - titre: Documentation Git – git bundle
    url: https://git-scm.com/docs/git-bundle
defis:
  - affirmation: "Un bundle nécessite un accès réseau au dépôt."
    reponse: faux
    explication: "C'est un fichier autonome : il se transporte sans réseau."
    phrase: "L'oublier pour sauvegarder un dépôt : un seul fichier suffit pourtant."
  - affirmation: "On peut cloner depuis un fichier bundle."
    reponse: vrai
    explication: "`git clone depot.bundle` fonctionne comme avec une adresse."
    phrase: "Se clone comme un dépôt."
---

## Définition

Un **bundle** est un **fichier unique** qui contient **des commits et leurs références** : on peut le copier sur une clé USB, l'envoyer, puis **cloner depuis lui** ou le récupérer comme un dépôt distant.

## Analogie

Un dossier compressé de tout le projet, avec son historique, qui se transporte sans connexion.

## En pratique

```bash
git bundle create projet.bundle --all
git clone projet.bundle copie       # clone depuis le fichier, sans réseau
git bundle verify projet.bundle
```

## Pièges courants

- L'oublier pour sauvegarder un dépôt : un seul fichier suffit pourtant.
- Un bundle incrémental dont la base manque : il ne peut pas être appliqué.

## À retenir

- Un fichier autonome avec l'historique.
- Se clone comme un dépôt.
