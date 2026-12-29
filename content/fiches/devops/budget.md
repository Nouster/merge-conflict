---
mot: BUDGET
titre: Budget d'erreur
niveau: 1
voir_aussi: []
docs:
- titre: Documentation Budget d'erreur
  url: https://sre.google/sre-book/embracing-risk/
defis:
- affirmation: Un SLO de 99,9 % laisse 0,1 % d'échecs tolérés.
  reponse: vrai
  explication: Le budget découle du SLO.
  phrase: Le budget découle du SLO
- affirmation: Un objectif de 100 % est idéal pour livrer souvent.
  reponse: faux
  explication: Il ne reste alors aucune marge pour livrer.
  phrase: 'Viser 100 % de disponibilité : il ne reste alors aucune marge pour livrer.'
---

## Définition

Un budget d'erreur est la **part d'échecs autorisée par un objectif de service**. Tant qu'il en reste, on livre ; épuisé, on stabilise.

## Analogie

L'argent de poche du mois, qu'on dépense en risques.

## En pratique

```text
SLO : 99,9 % de succès sur 30 jours
Budget : 0,1 %   <- échecs tolérés
1 000 000 de requêtes => 1 000 erreurs
Déjà 800 erreurs : ralentir les livraisons
```

## Pièges courants

- Viser 100 % de disponibilité : il ne reste alors aucune marge pour livrer.
- Ignorer un budget épuisé : la priorité passe à la fiabilité.

## À retenir

- Le budget découle du SLO
- Épuisé, il freine les mises en production
