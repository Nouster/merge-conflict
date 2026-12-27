---
mot: CLONE
titre: Clone
niveau: 1
voir_aussi: [SNOWFLAKE]
docs:
  - titre: Documentation de Git – git clone
    url: https://git-scm.com/docs/git-clone
defis:
  - affirmation: "Cloner un dépôt ne récupère que le dernier fichier modifié."
    reponse: faux
    explication: "Par défaut, on récupère tout l'historique."
    phrase: "Croire qu'un clone est un simple téléchargement des fichiers actuels."
  - affirmation: "Un clone Git garde un lien vers le dépôt d'origine."
    reponse: vrai
    explication: "Ce dépôt est nommé origin par défaut."
    phrase: "Cloner, puis suivre origin."
---

## Définition

Un **clone** est une **copie** d'un original : un dépôt Git avec son historique, ou une machine virtuelle dupliquée.

## Analogie

La photocopie complète d'un classeur, onglets compris.

## En pratique

```bash
git clone https://example.com/equipe/infra.git
cd infra && git remote -v
```

## Pièges courants

- Croire qu'un clone est un simple téléchargement des fichiers actuels.
- Cloner un dépôt ne copie pas les fichiers ignorés, comme le state local.

## À retenir

- Cloner, puis suivre origin.
- L'IaC préfère reconstruire depuis le code.
