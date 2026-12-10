---
mot: CGROUP
titre: cgroups
niveau: 2
voir_aussi: [CONTENEUR, NAMESPACE, QUOTA]
docs:
  - titre: Linux man-pages – cgroups(7)
    url: https://man7.org/linux/man-pages/man7/cgroups.7.html
defis:
  - affirmation: "Les cgroups cachent les autres processus au conteneur."
    reponse: faux
    explication: "Ce sont les namespaces qui isolent la vue."
    phrase: "Les namespaces isolent la vue ; les cgroups limitent la consommation."
  - affirmation: "`--memory 512m` s'appuie sur les cgroups."
    reponse: vrai
    explication: "Ils plafonnent la RAM."
    phrase: "`--memory 512m` s'appuie sur les cgroups."
---

## Définition

Les **cgroups** (control groups) sont un mécanisme du **noyau Linux** qui **limite** ce qu'un groupe de processus consomme : CPU, mémoire, disque. Docker s'en sert pour plafonner chaque conteneur.

## Analogie

Le compteur d'eau d'un appartement : il limite et mesure ce que chacun consomme.

## En pratique

```bash
docker run -d --memory 512m --cpus 1.5 boutique:1.4.0
docker stats --no-stream
```

## Pièges courants

- Ne fixer aucune limite : un conteneur peut affamer tous les autres.
- Donner à la JVM plus de mémoire que la limite du conteneur.

## À retenir

- `--memory 512m` s'appuie sur les cgroups.
- Les namespaces isolent la vue ; les cgroups limitent la consommation.
