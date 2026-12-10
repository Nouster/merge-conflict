---
mot: SATURATION
titre: Saturation
niveau: 3
voir_aussi: [JAUGE, TRAFIC, SCALABILITE]
docs:
  - titre: Google SRE Book – The Four Golden Signals
    url: https://sre.google/sre-book/monitoring-distributed-systems/#xref_monitoring_golden-signals
defis:
  - affirmation: "Un système va bien tant qu'il n'est pas à 100 %."
    reponse: faux
    explication: "Les problèmes commencent souvent bien avant."
    phrase: "Les problèmes commencent souvent bien avant 100 %."
  - affirmation: "La saturation est un des quatre signaux d'or."
    reponse: vrai
    explication: "Avec latence, trafic et erreurs."
    phrase: "La saturation est un des quatre signaux d'or."
---

## Définition

La **saturation** mesure à quel point une ressource est **pleine** : CPU, mémoire, disque, file d'attente, pool de connexions. C'est un des **quatre signaux d'or** avec la latence, le trafic et les erreurs.

## Analogie

Une autoroute à 80 % de sa capacité : elle roule encore, mais le moindre freinage crée un bouchon.

## En pratique

```bash
# file d'attente des connexions à la base (exemple Spring/HikariCP)
curl -s localhost:8080/actuator/metrics/hikaricp.connections.pending
```

## Pièges courants

- Attendre 100 % pour réagir.
- Ne surveiller que le CPU et oublier les files d'attente.

## À retenir

- La saturation est un des quatre signaux d'or.
- Les problèmes commencent souvent bien avant 100 %.
