---
mot: SCRAPE
titre: Scrape
niveau: 3
voir_aussi: [PROMETHEUS, EXPORTER, TELEMETRIE]
docs:
  - titre: "Prometheus – Configuration : scrape_config"
    url: https://prometheus.io/docs/prometheus/latest/configuration/configuration/#scrape_config
defis:
  - affirmation: "En mode scrape, l'appli envoie ses métriques au serveur."
    reponse: faux
    explication: "C'est le serveur qui vient les lire."
    phrase: "C'est le serveur qui vient lire les métriques."
  - affirmation: "Une cible qui ne répond pas au scrape passe à `up == 0`."
    reponse: vrai
    explication: "On peut alerter dessus."
    phrase: "Une cible qui ne répond pas passe à `up == 0`."
---

## Définition

Un **scrape** est la lecture, par Prometheus, de la page `/metrics` d'une cible, **à intervalle fixe** (15 s souvent). C'est le modèle « **pull** » : le collecteur passe chercher.

## Analogie

Le facteur qui relève les compteurs : il passe chez vous, vous n'envoyez rien.

## En pratique

```bash
curl -s localhost:8080/actuator/prometheus | head
```

## Pièges courants

- Un intervalle trop court qui charge l'appli pour rien.
- Oublier d'alerter quand une cible ne répond plus.

## À retenir

- C'est le serveur qui vient lire les métriques.
- Une cible qui ne répond pas passe à `up == 0`.
