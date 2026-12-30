---
mot: RPO
titre: RPO (Recovery Point Objective)
niveau: 1
voir_aussi: []
docs:
- titre: Documentation RPO (Recovery Point Objective)
  url: https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/business-continuity-plan-bcp.html
defis:
- affirmation: Le RPO fixe la perte de données tolérée après un incident.
  reponse: vrai
  explication: Le RPO dicte le rythme des sauvegardes.
  phrase: Le RPO dicte le rythme des sauvegardes
- affirmation: Le RPO fixe le temps maximal pour remettre le service en route.
  reponse: faux
  explication: Le premier borne les données perdues, le second la durée d'arrêt.
  phrase: 'Confondre RPO et RTO : le premier borne les données perdues, le second la durée d''arrêt.'
---

## Définition

Le RPO est la **quantité de données qu'on accepte de perdre**, exprimée en durée. Il détermine la fréquence des sauvegardes ou de la réplication.

## Analogie

La dernière sauvegarde d'une partie, qui décide de ce qu'il faudra rejouer.

## En pratique

```text
Sauvegarde toutes les heures
=> RPO visé : 1 h   <- perte maximale acceptée
Panne à 14 h 50
Dernière copie à 14 h 00
Perte : 50 minutes
```

## Pièges courants

- Confondre RPO et RTO : le premier borne les données perdues, le second la durée d'arrêt.
- Ne jamais tester la restauration : une sauvegarde illisible ne tient aucun objectif.

## À retenir

- Le RPO dicte le rythme des sauvegardes
- Un objectif se vérifie en restaurant
