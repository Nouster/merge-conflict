---
mot: "ZIP"
titre: "Archive ZIP"
niveau: 1
voir_aussi: ["CLONE"]
docs:
  - titre: "Documentation GitHub – Archive ZIP"
    url: https://docs.github.com/en/repositories/working-with-files/using-files/downloading-source-code-archives
defis:
  - affirmation: "Un ZIP contient le dossier `.git`."
    reponse: faux
    explication: "Il ne contient que les fichiers."
    phrase: "Vouloir faire `git pull` dans un dossier extrait d'un ZIP."
  - affirmation: "`git archive` crée une archive."
    reponse: vrai
    explication: "Un ZIP ne contient pas l'historique."
    phrase: "Un ZIP ne contient pas l'historique."
---

## Définition

L'**archive ZIP** télécharge les **fichiers** d'un dépôt **sans historique** ni lien avec le distant.

## Analogie

La photocopie d'un livre, sans ses brouillons.

## En pratique

```bash
git archive --format=zip -o projet.zip HEAD
git clone --depth 1 https://exemple.org/depot.git
```

## Pièges courants

- Vouloir faire `git pull` dans un dossier extrait d'un ZIP.
- Croire qu'on peut contribuer depuis l'archive.

## À retenir

- Un ZIP ne contient pas l'historique.
- Pour travailler, on clone.
