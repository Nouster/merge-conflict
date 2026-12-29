---
mot: QPS
titre: QPS (requêtes par seconde)
niveau: 3
voir_aussi: [BENCHMARK, SLO, REPLICA]
docs:
  - titre: Google SRE Book – Monitoring Distributed Systems
    url: https://sre.google/sre-book/monitoring-distributed-systems/
defis:
  - affirmation: "Le QPS mesure un débit, pas une latence."
    reponse: vrai
    explication: "Ce sont deux grandeurs."
    phrase: "Débit et latence se mesurent ensemble."
  - affirmation: "Un QPS moyen suffit à dimensionner un service."
    reponse: faux
    explication: "Les pics comptent."
    phrase: "Dimensionner sur la moyenne : les pics saturent le service, viser le pic avec de la marge."
---

## Définition

Le QPS est **le nombre de requêtes traitées chaque seconde**. Avec la latence, il sert à dimensionner les répliques et à surveiller la charge d'un modèle servi.

## Analogie

Le nombre de voitures qui passent au péage chaque seconde, à distinguer du temps d'attente de chacune.

## En pratique

```python
requetes = 12_000
duree_s = 60
qps = requetes / duree_s                 # débit
latence_s = 0.050
en_cours = qps * latence_s               # loi de Little
print(qps, en_cours)                     # 200.0 10.0
```

## Pièges courants

- Dimensionner sur la moyenne : les pics saturent le service, viser le pic avec de la marge.
- Annoncer un débit sans latence : il ne dit rien du confort, préciser le p99 à ce débit.

## À retenir

- Débit et latence se mesurent ensemble.
- Requêtes en cours = débit × latence.
