---
mot: STAGED
titre: Fichier préparé
niveau: 1
voir_aussi: [INDEX, ADD, COMMIT, STATUS]
docs:
  - titre: Documentation Git – git status
    url: https://git-scm.com/docs/git-status
defis:
  - affirmation: "Un fichier préparé est déjà dans l'historique."
    reponse: faux
    explication: "Il est dans l'index, prêt à être validé, mais pas encore enregistré."
    phrase: "Modifier le fichier après `git add` : il est à la fois préparé (ancienne version) et modifié."
  - affirmation: "`git status` affiche les fichiers préparés dans la section « Changes to be committed »."
    reponse: vrai
    explication: "Ils sont prêts pour le prochain commit."
    phrase: "`git restore --staged` l'en retire."
---

## Définition

Un fichier **préparé** (*staged*) est un fichier dont les modifications ont été **ajoutées à l'index** : il sera dans le prochain commit.

## Analogie

Un colis fermé posé près de la porte : il part au prochain passage du facteur.

## En pratique

```bash
git add accueil.html
git status                 # Changes to be committed: modified: accueil.html
git restore --staged accueil.html   # le retire de l'index sans perdre les changements
```

## Pièges courants

- Modifier le fichier après `git add` : il est à la fois préparé (ancienne version) et modifié.
- Croire qu'il est enregistré : il faut encore commit.

## À retenir

- Dans l'index, pas encore dans l'historique.
- `git restore --staged` l'en retire.
