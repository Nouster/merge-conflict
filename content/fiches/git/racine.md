---
mot: RACINE
titre: Racine du dépôt
niveau: 1
voir_aussi: [CHEMIN, DOTGIT, DEPOT, INIT]
docs:
  - titre: Documentation Git – git rev-parse
    url: https://git-scm.com/docs/git-rev-parse
defis:
  - affirmation: "Git ne fonctionne que depuis la racine du dépôt."
    reponse: faux
    explication: "Il remonte tout seul jusqu'à elle depuis un sous-dossier."
    phrase: "Créer un dépôt dans un sous-dossier d'un autre dépôt : deux historiques imbriqués."
  - affirmation: "La racine du dépôt est le dossier qui contient `.git`."
    reponse: vrai
    explication: "Les chemins partent de là."
    phrase: "Dossier du `.git`."
---

## Définition

La **racine** du dépôt est le **dossier qui contient `.git`**. Les chemins de Git partent de là, et Git la retrouve depuis n'importe quel sous-dossier.

## Analogie

L'entrée d'une maison : on peut être dans n'importe quelle pièce, tous les chemins partent de la porte.

## En pratique

```bash
cd src/app
git rev-parse --show-toplevel      # /home/ada/projet
cd "$(git rev-parse --show-toplevel)"
```

## Pièges courants

- Créer un dépôt dans un sous-dossier d'un autre dépôt : deux historiques imbriqués.
- Lancer `git init` au mauvais endroit : le dépôt n'est pas à la racine du projet.

## À retenir

- Dossier du `.git`.
- `git rev-parse --show-toplevel`.
