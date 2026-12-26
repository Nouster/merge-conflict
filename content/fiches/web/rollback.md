---
mot: ROLLBACK
titre: "Retour arrière"
niveau: 3
voir_aussi: [CANARY, RESET]
docs:
  - titre: "MDN – Glossaire : Continuous integration"
    url: https://developer.mozilla.org/en-US/docs/Glossary/Continuous_integration
defis:
  - affirmation: "Un rollback annule forcément toutes les données écrites."
    reponse: faux
    explication: "Les données écrites par la nouvelle version peuvent rester, selon les changements de schéma."
    phrase: "Croire qu'un rollback annule les données écrites par la nouvelle version : le schéma peut rester modifié."
  - affirmation: "Le plus rapide est souvent de revenir en arrière d'abord."
    reponse: vrai
    explication: "La correction peut attendre une fois le service rétabli."
    phrase: "Le plus rapide est souvent de revenir en arrière d'abord."
---

## Définition

Un **rollback** remet en production la version précédente, saine, quand un déploiement casse le service. C'est souvent plus rapide que de corriger le bug en urgence.

## Analogie

Remettre l'ancienne version d'un logiciel après une mise à jour qui plante, le temps de la corriger.

## En pratique

```bash
kubectl rollout undo deployment/api
kubectl rollout status deployment/api
```

## Pièges courants

- Croire qu'un rollback annule les données écrites par la nouvelle version : le schéma peut rester modifié.
- Attendre la correction pour revenir en arrière : le retour arrière doit être prévu d'avance.

## À retenir

- Un rollback ramène la version précédente, saine.
- Le plus rapide est souvent de revenir en arrière d'abord.
