---
mot: "EXTENSION"
titre: "Extension de gh"
niveau: 2
voir_aussi: [AUTH, SET]
docs:
  - titre: "Documentation GitHub – Extension de gh"
    url: https://cli.github.com/manual/gh_extension
defis:
  - affirmation: "Toutes les extensions sont vérifiées par GitHub."
    reponse: faux
    explication: "Chacun peut en publier."
    phrase: "Installer une extension sans regarder qui la publie."
  - affirmation: "`gh extension upgrade` met à jour."
    reponse: vrai
    explication: "Elle s'installe depuis un dépôt."
    phrase: "Elle s'installe depuis un dépôt."
---

## Définition

Une **extension** ajoute une **nouvelle commande** à la CLI de GitHub.

## Analogie

Un embout en plus sur la même perceuse.

## En pratique

```bash
gh extension install owner/gh-exemple
gh extension list
```

## Pièges courants

- Installer une extension sans regarder qui la publie.
- Ne jamais les mettre à jour.

## À retenir

- Elle s'installe depuis un dépôt.
- `gh extension list` les affiche.
