---
mot: CONFIGURATION
titre: "Configuration"
niveau: 2
voir_aussi: [BLUEGREEN, COLLABORATION, DELIVERABLE]
docs:
  - titre: "12factor.net – Configuration"
    url: https://12factor.net/config
defis:
  - affirmation: "La configuration devrait changer sans reconstruire l'image."
    reponse: vrai
    explication: "Elle se range hors du code."
    phrase: "Ce qui varie."
  - affirmation: "Un secret retiré du dépôt disparaît de l'historique."
    reponse: faux
    explication: "Un secret dans le dépôt reste dans l'historique."
    phrase: "Changer un réglage ne devrait pas exiger de reconstruire l'image."
---

## Définition

La **configuration** regroupe ce qui varie entre environnements. Elle se range hors du code.

## Analogie

Les réglages d'un même appareil selon la pièce.

## En pratique

```bash
DATABASE_URL=postgres://db/shop LOG_LEVEL=info node server.js
```

## Pièges courants

- Changer un réglage ne devrait pas exiger de reconstruire l'image.
- Un secret dans le dépôt reste dans l'historique.

## À retenir

- Ce qui varie.
- Hors du code.
