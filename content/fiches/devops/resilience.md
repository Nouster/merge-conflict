---
mot: RESILIENCE
titre: Résilience
niveau: 3
voir_aussi: [ORCHESTRATION, SCALABILITE, ROLLBACK, MONITORING]
docs:
  - titre: Google SRE Book – Addressing Cascading Failures
    url: https://sre.google/sre-book/addressing-cascading-failures/
defis:
  - affirmation: "Un appel sans délai d'attente peut tout bloquer si le service est lent."
    reponse: vrai
    explication: "D'où les timeouts."
    phrase: "Appeler un service sans délai d'attente : un service lent bloque tout."
  - affirmation: "Réessayer sans limite aide un service en panne à se rétablir."
    reponse: faux
    explication: "On aggrave sa panne."
    phrase: "Réessayer sans limite : on aggrave la panne du service distant."
---

## Définition

La **résilience** est la capacité d'un système à **continuer de rendre service** malgré les pannes : une machine qui tombe, un service lent, un pic de trafic. On la construit avec plusieurs copies, des délais d'attente (timeouts), des nouvelles tentatives limitées, des disjoncteurs (*circuit breakers*) et un fonctionnement dégradé plutôt qu'une panne totale.

## Analogie

Un avion à plusieurs moteurs : si l'un tombe en panne, il continue de voler, moins vite, le temps de se poser.

## En pratique

```yaml
# Resilience4j (Spring Boot) : disjoncteur et nouvelles tentatives vers un service de paiement
resilience4j:
  circuitbreaker:
    instances:
      paiement:
        failureRateThreshold: 50
        waitDurationInOpenState: 30s
  retry:
    instances:
      paiement:
        maxAttempts: 3
        waitDuration: 500ms
  timelimiter:
    instances:
      paiement:
        timeoutDuration: 2s
```

## Pièges courants

- Appeler un service sans délai d'attente : un service lent bloque tout.
- Réessayer sans limite : on aggrave la panne du service distant.
- Une seule copie de chaque service.

## À retenir

- Rendre service malgré les pannes.
- Copies multiples, timeouts, disjoncteurs.
- Mode dégradé plutôt que panne totale.
