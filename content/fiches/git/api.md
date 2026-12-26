---
mot: "API"
titre: "API GitHub"
niveau: 1
voir_aussi: ["APP", "TOKEN"]
docs:
  - titre: "Documentation GitHub – API GitHub"
    url: https://docs.github.com/en/get-started/learning-about-github/github-glossary
defis:
  - affirmation: "Une API est une page de réglages."
    reponse: faux
    explication: "C'est une interface pour les programmes."
    phrase: "Publier un jeton d'API dans le code."
  - affirmation: "`gh api` interroge GitHub depuis le terminal."
    reponse: vrai
    explication: "Une API sert aux programmes."
    phrase: "Une API sert aux programmes."
---

## Définition

Une **API** permet à un **programme de demander des informations** ou des actions à un service.

## Analogie

Le guichet réservé aux machines.

## En pratique

```bash
gh api repos/git/git
gh api user
```

## Pièges courants

- Publier un jeton d'API dans le code.
- Interroger l'API en boucle sans respecter les limites.

## À retenir

- Une API sert aux programmes.
- L'accès demande souvent un jeton.
