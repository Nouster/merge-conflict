---
mot: SATURATION
titre: "Saturation"
niveau: 3
voir_aussi: [LATENCY, POOL, LOAD, METRICS]
docs:
  - titre: "Google SRE – Monitoring Distributed Systems"
    url: https://sre.google/sre-book/monitoring-distributed-systems/
defis:
  - affirmation: "La saturation fait partie des quatre signaux dorés."
    reponse: vrai
    explication: "Avec la latence, le trafic et les erreurs."
    phrase: "C'est l'un des quatre signaux dorés."
  - affirmation: "Surveiller le processeur suffit pour détecter la saturation."
    reponse: faux
    explication: "D'autres ressources saturent aussi."
    phrase: "Ne surveiller que le processeur : mémoire, disque et pools peuvent saturer avant."
---

## Définition

La saturation mesure **à quel point une ressource est pleine**, et le travail qui attend faute de place. En test, un pool saturé provoque des délais dépassés au hasard.

## Analogie

Un parking presque complet : on tourne longtemps avant même qu'il soit plein.

## En pratique

```properties
# pool volontairement petit pour révéler la saturation
spring.datasource.hikari.maximum-pool-size=2
# attente maximale d'une connexion, en millisecondes
spring.datasource.hikari.connection-timeout=1000
```

## Pièges courants

- Ne surveiller que le processeur : mémoire, disque et pools peuvent saturer avant.
- Agrandir le pool sans chercher les connexions jamais rendues.

## À retenir

- C'est l'un des quatre signaux dorés.
- La latence se dégrade souvent avant le maximum.
