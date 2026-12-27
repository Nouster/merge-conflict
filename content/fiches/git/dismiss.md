---
mot: "DISMISS"
titre: "Écarter une relecture"
niveau: 2
voir_aussi: [APPROVER, STALE]
docs:
  - titre: "Documentation GitHub – Écarter une relecture"
    url: https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/reviewing-changes-in-pull-requests/dismissing-a-pull-request-review
defis:
  - affirmation: "Écarter une relecture l'efface de la conversation."
    reponse: faux
    explication: "Elle reste visible."
    phrase: "Écarter une demande de changements sans en parler à son auteur."
  - affirmation: "Il faut des droits sur le dépôt pour le faire."
    reponse: vrai
    explication: "Un motif est demandé."
    phrase: "Un motif est demandé."
---

## Définition

**Dismiss** consiste à **écarter une relecture** pour qu'elle ne compte plus dans la décision.

## Analogie

Un arbitre qui annule un carton, motif à l'appui.

## En pratique

```bash
gh pr view 12 --json reviews
```

## Pièges courants

- Écarter une demande de changements sans en parler à son auteur.
- S'en servir pour contourner une critique fondée.

## À retenir

- Un motif est demandé.
- La relecture reste dans l'historique.
