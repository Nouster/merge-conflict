---
mot: "THROTTLE"
titre: "Limitation de débit"
niveau: 3
voir_aussi: ["SNAPSHOT", "TOKEN", "GRAMMAR"]
docs:
  - titre: "Refactoring.Guru – Patrons comportementaux"
    url: https://refactoring.guru/fr/design-patterns/behavioral-patterns
defis:
  - affirmation: "Un 429 indique au client de ralentir."
    reponse: vrai
    explication: "Avec un délai."
    phrase: "429 et `Retry-After`."
  - affirmation: "Throttler refuse toutes les requêtes."
    reponse: faux
    explication: "Il les cadence."
    phrase: "Limiter sans le signaler."
---

## Définition

Le **throttling** **limite la cadence** des appels.

## Analogie

Un portillon qui laisse passer un à un.

## En Java

```java
class Throttle { long last; boolean allow(long now) { if (now - last < 100) return false; last = now; return true; } }
```

## Pièges courants

- Limiter sans le signaler.
- Une limite globale unique.

## À retenir

- 429 et `Retry-After`.
- Par client.
