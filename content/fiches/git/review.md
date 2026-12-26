---
mot: "REVIEW"
titre: "Relecture de code"
niveau: 1
voir_aussi: ["PULLREQUEST"]
docs:
  - titre: "Documentation GitHub – Relecture de code"
    url: https://docs.github.com/en/pull-requests/how-tos/review-pull-requests/reviewing-proposed-changes-in-a-pull-request
defis:
  - affirmation: "Relire ses propres PR suffit toujours."
    reponse: faux
    explication: "Un autre regard est précieux."
    phrase: "Approuver sans lire."
  - affirmation: "On peut demander des changements."
    reponse: vrai
    explication: "La relecture attrape des erreurs."
    phrase: "La relecture attrape des erreurs."
---

## Définition

Une **review** est la **relecture d'une pull request** : commenter, approuver ou demander des changements.

## Analogie

Un second regard avant d'imprimer.

## En pratique

```bash
gh pr review 8 --approve
gh pr review 8 --comment -b "Une question"
```

## Pièges courants

- Approuver sans lire.
- Critiquer la personne au lieu du code.

## À retenir

- La relecture attrape des erreurs.
- Elle se fait avant la fusion.
