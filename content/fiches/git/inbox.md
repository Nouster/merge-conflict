---
mot: "INBOX"
titre: "Boîte de notifications"
niveau: 1
voir_aussi: ["WATCH"]
docs:
  - titre: "Documentation GitHub – Boîte de notifications"
    url: https://docs.github.com/en/get-started/learning-about-github/github-glossary
defis:
  - affirmation: "L'inbox contient les commits."
    reponse: faux
    explication: "Elle contient des avis."
    phrase: "Laisser des centaines de notifications non lues."
  - affirmation: "On peut se désabonner d'un fil."
    reponse: vrai
    explication: "L'inbox rassemble les notifications."
    phrase: "L'inbox rassemble les notifications."
---

## Définition

L'**inbox** de GitHub **regroupe les notifications** : mentions, demandes de relecture, réponses.

## Analogie

La corbeille de courrier à trier.

## En pratique

```bash
gh api notifications
```

## Pièges courants

- Laisser des centaines de notifications non lues.
- Tout suivre et rater l'important.

## À retenir

- L'inbox rassemble les notifications.
- On les marque comme lues.
