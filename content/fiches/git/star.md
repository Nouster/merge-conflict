---
mot: "STAR"
titre: "Star"
niveau: 1
voir_aussi: ["WATCH"]
docs:
  - titre: "Documentation GitHub – Star"
    url: https://docs.github.com/en/get-started/exploring-projects-on-github/saving-repositories-with-stars
defis:
  - affirmation: "Mettre une star abonne aux notifications."
    reponse: faux
    explication: "C'est Watch qui le fait."
    phrase: "Croire que la star envoie des notifications."
  - affirmation: "On peut lister ses dépôts étoilés."
    reponse: vrai
    explication: "Une star sert de favori."
    phrase: "Une star sert de favori."
---

## Définition

Une **star** est une marque posée sur un dépôt pour **le retrouver plus tard**, sans s'abonner.

## Analogie

Un marque-page dans un livre.

## En pratique

```bash
gh api -X PUT user/starred/git/git
gh api user/starred
```

## Pièges courants

- Croire que la star envoie des notifications.
- Juger la qualité d'un projet au seul nombre de stars.

## À retenir

- Une star sert de favori.
- Watch sert à suivre l'activité.
