---
mot: BUDGET
titre: Budget d'erreur
niveau: 3
voir_aussi: [SLO, SLI, FREEZE]
docs:
  - titre: Google SRE Workbook – Implementing SLOs (error budgets)
    url: https://sre.google/workbook/implementing-slos/
defis:
  - affirmation: "Un budget d'erreur à zéro est l'objectif idéal."
    reponse: faux
    explication: "Il est fait pour être dépensé."
    phrase: "Il est fait pour être dépensé : livrer vite tant qu'il en reste."
  - affirmation: "Avec un SLO de 99,9 %, le budget est de 0,1 %."
    reponse: vrai
    explication: "Environ 43 minutes par mois."
    phrase: "Avec un SLO de 99,9 %, le budget est de 0,1 %, environ 43 minutes par mois."
---

## Définition

Le **budget d'erreur** est ce que le SLO **autorise à rater** : avec 99,9 %, on a droit à 0,1 % d'échec, environ 43 minutes par mois. Tant qu'il reste du budget, on livre ; s'il est épuisé, on fiabilise.

## Analogie

Un forfait de données : on peut le consommer, mais une fois vide, on ralentit.

## En pratique

```bash
# minutes de panne autorisées sur 30 jours pour 99,9 %
echo "30 * 24 * 60 * 0.001" | bc
```

## Pièges courants

- Ne jamais le dépenser : on livre trop lentement.
- Continuer à livrer des nouveautés alors qu'il est épuisé.

## À retenir

- Avec un SLO de 99,9 %, le budget est de 0,1 %, environ 43 minutes par mois.
- Il est fait pour être dépensé : livrer vite tant qu'il en reste.
