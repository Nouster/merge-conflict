---
mot: PROMQL
titre: PromQL
niveau: 1
voir_aussi: []
docs:
- titre: Documentation PromQL
  url: https://prometheus.io/docs/prometheus/latest/querying/basics/
defis:
- affirmation: La fonction rate donne la vitesse d'augmentation d'un compteur.
  reponse: vrai
  explication: Appliquer rate aux compteurs.
  phrase: Appliquer rate aux compteurs
- affirmation: La valeur brute d'un compteur donne le nombre de requêtes par seconde.
  reponse: faux
  explication: Il ne fait que croître, il faut lui appliquer rate.
  phrase: 'Lire un compteur brut : il ne fait que croître, il faut lui appliquer rate.'
---

## Définition

PromQL est le **langage de requête de Prometheus** sur des séries temporelles. Il sert aux graphiques comme aux alertes.

## Analogie

Les formules d'un tableur, appliquées à des mesures qui arrivent en continu.

## En pratique

```text
sum by (service) (
  rate(http_requests_total{status=~"5.."}[5m])
)   # erreurs 5xx par seconde
```

## Pièges courants

- Lire un compteur brut : il ne fait que croître, il faut lui appliquer rate.
- Sommer avant le rate : on calcule d'abord le taux, puis la somme.

## À retenir

- Appliquer rate aux compteurs
- Agréger après le taux
