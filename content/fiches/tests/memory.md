---
mot: MEMORY
titre: Mémoire
niveau: 2
voir_aussi: [HEAP, LOAD, CRASH]
docs:
  - titre: Jest – CLI options
    url: https://jestjs.io/docs/cli
defis:
  - affirmation: "Une fuite retient des données devenues inutiles."
    reponse: vrai
    explication: "Leur accumulation finit par saturer le programme."
    phrase: "Une fuite retient des données devenues inutiles."
  - affirmation: "Un ramasse-miettes empêche toute fuite."
    reponse: faux
    explication: "Il ne libère pas les objets encore référencés."
    phrase: "Croire qu'un ramasse-miettes empêche toute fuite."
---

## Définition

La **mémoire** est l'espace où un programme garde ses données en cours d'exécution. Une **fuite**, des données retenues sans utilité, la remplit peu à peu : un test long aide à la repérer.

## Analogie

Un bureau où l'on empile des dossiers sans jamais en ranger : un jour, plus de place pour travailler.

## En pratique

```bash
jest --logHeapUsage --runInBand   # tas utilisé après chaque fichier de test
jest --detectLeaks                # expérimental : signale des fuites
```

## Pièges courants

- Croire qu'un ramasse-miettes empêche toute fuite.
- Conclure à une fuite sur une seule mesure : observer la tendance.

## À retenir

- Une fuite retient des données devenues inutiles.
- On la voit à la consommation qui monte sans redescendre.
