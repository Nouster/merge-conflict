---
mot: RPO
titre: RPO
niveau: 3
voir_aussi: [SLA, PITR, SNAPSHOT]
docs:
  - titre: Wikipédia – Recovery point objective
    url: https://en.wikipedia.org/wiki/Recovery_point_objective
defis:
  - affirmation: "Un RPO de 5 min impose de sauvegarder au moins toutes les 5 minutes."
    reponse: vrai
    explication: "Au pire, on perd 5 minutes de données : la sauvegarde doit être plus fréquente."
    phrase: "RPO = 5 min : au pire, 5 min de données perdues."
  - affirmation: "Le RPO est le temps maximal d'arrêt du service."
    reponse: faux
    explication: "Le RPO mesure la perte de données ; le temps d'arrêt est le RTO."
    phrase: "Le RPO ne mesure pas la durée d'arrêt : c'est le RTO."
---

## Définition

Le **RPO** (Recovery Point Objective) est la perte de données maximale tolérée, mesurée en temps. Un RPO de 5 minutes impose une sauvegarde ou une réplication au moins toutes les 5 minutes.

## Analogie

Un joueur qui sauvegarde sa partie toutes les cinq minutes : au pire, il rejoue les cinq dernières minutes.

## En pratique

```text
RPO = 5 min   -> au pire, 5 min de données perdues
RTO = 30 min  -> le service doit revenir en 30 min
```

## Pièges courants

- Le RPO ne mesure pas la durée d'arrêt : c'est le RTO.
- Un RPO de zéro demande une réplication synchrone, plus coûteuse en latence.

## À retenir

- RPO : combien de données on peut perdre.
- RTO : combien de temps le service peut rester à l'arrêt.
- Le RPO fixe la fréquence des sauvegardes.
- RPO = 5 min : au pire, 5 min de données perdues.
