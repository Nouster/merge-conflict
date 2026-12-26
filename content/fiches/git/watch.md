---
mot: "WATCH"
titre: "Watch"
niveau: 1
voir_aussi: ["STAR"]
docs:
  - titre: "Documentation GitHub – Watch"
    url: https://docs.github.com/en/subscriptions-and-notifications/get-started/configuring-notifications
defis:
  - affirmation: "Watch ne fait que marquer un favori."
    reponse: faux
    explication: "C'est la star qui marque un favori."
    phrase: "Tout suivre et crouler sous les notifications."
  - affirmation: "On peut ne suivre que les versions."
    reponse: vrai
    explication: "Watch envoie des notifications."
    phrase: "Watch envoie des notifications."
---

## Définition

**Watch** est le bouton GitHub qui **abonne** à l'activité d'un dépôt.

## Analogie

S'abonner à la lettre d'information d'une association.

## En pratique

```bash
gh api -X PUT repos/git/git/subscription -F subscribed=true
gh api notifications
```

## Pièges courants

- Tout suivre et crouler sous les notifications.
- Confondre Watch et Star.

## À retenir

- Watch envoie des notifications.
- On choisit quels événements suivre.
