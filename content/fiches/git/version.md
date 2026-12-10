---
mot: VERSION
titre: Version
niveau: 1
voir_aussi: [CONFIG, CLONE, SWITCH, DEPOT]
docs:
  - titre: Documentation Git – git version
    url: https://git-scm.com/docs/git
defis:
  - affirmation: "Toutes les commandes Git existent dans toutes les versions."
    reponse: faux
    explication: "Certaines sont récentes : `switch` et `restore` datent de la 2.23."
    phrase: "Suivre un tutoriel récent avec une vieille version : la commande est inconnue."
  - affirmation: "`git --version` affiche la version installée."
    reponse: vrai
    explication: "Utile pour comprendre pourquoi une commande n'existe pas."
    phrase: "`git --version`."
---

## Définition

La **version** de Git installée détermine les commandes disponibles. `git --version` l'affiche. Les commandes récentes (`switch`, `restore`) n'existent pas dans les anciennes versions.

## Analogie

La version d'un logiciel sur ton téléphone : une fonction récente n'existe pas dans une ancienne.

## En pratique

```bash
git --version             # git version 2.43.0
git switch --help         # absente avant la 2.23
```

## Pièges courants

- Suivre un tutoriel récent avec une vieille version : la commande est inconnue.
- Croire que `git version` est une version du projet : c'est celle de l'outil.

## À retenir

- `git --version`.
- Mettre à jour pour les commandes récentes.
