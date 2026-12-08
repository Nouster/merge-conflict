---
mot: GIT
titre: Git
niveau: 1
voir_aussi: [DEPOT, COMMIT, BRANCHE, INIT]
docs:
  - titre: Pro Git – Démarrage rapide (en français)
    url: https://git-scm.com/book/fr/v2/D%C3%A9marrage-rapide-%C3%80-propos-de-la-gestion-de-version
  - titre: Documentation Git
    url: https://git-scm.com/docs
defis:
  - affirmation: "Git et GitHub sont deux noms pour le même outil."
    reponse: faux
    explication: "Git est l'outil ; GitHub, un site qui héberge des dépôts Git."
    phrase: "Confondre Git et GitHub : Git est l'outil, GitHub un site qui héberge des dépôts Git."
  - affirmation: "Avec Git, chaque copie du dépôt contient tout l'historique du projet."
    reponse: vrai
    explication: "Git est distribué : pas besoin du serveur pour consulter l'historique."
    phrase: "Distribué : chaque copie a tout l'historique."
---

## Définition

**Git** est un **gestionnaire de versions** : il garde l'historique de chaque modification d'un projet, sous forme de commits, pour pouvoir revenir en arrière, travailler à plusieurs et comparer deux versions. Il est **distribué** : chaque développeur a une copie complète de l'historique sur sa machine.

## Analogie

Un jeu vidéo avec des points de sauvegarde : chaque commit est une sauvegarde à laquelle on peut revenir, et chaque joueur garde toutes ses sauvegardes chez lui.

## En pratique

```bash
git init                     # transformer le dossier en dépôt Git
git add index.html           # préparer le fichier
git commit -m "Première page" # enregistrer une version
git log --oneline            # voir l'historique
```

## Pièges courants

- Confondre Git et GitHub : Git est l'outil, GitHub un site qui héberge des dépôts Git.
- Croire qu'un fichier modifié est sauvegardé : tant qu'il n'est pas commité, Git ne le garde pas.

## À retenir

- Garde l'historique d'un projet, commit par commit.
- Distribué : chaque copie a tout l'historique.
- Git ≠ GitHub.
