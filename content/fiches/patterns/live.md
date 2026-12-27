---
mot: "LIVE"
titre: "Vivant"
niveau: 2
voir_aussi: ["POOL", "PROXIED", "UNIFORM"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Un échec de liveness provoque un redémarrage."
    reponse: vrai
    explication: "Pas la readiness."
    phrase: "Redémarrer si bloqué."
  - affirmation: "La liveness coupe seulement le trafic."
    reponse: faux
    explication: "Elle redémarre."
    phrase: "Vérifier la base dans la liveness."
---

## Définition

La sonde de **liveness** dit si un service **doit être redémarré**.

## Analogie

Un pouls : présent ou non.

## En Java

```java
class Health {
    boolean liveness() { return true; }   // sinon redémarrage
}
```

## Pièges courants

- Vérifier la base dans la liveness.
- Un seuil trop court.

## À retenir

- Redémarrer si bloqué.
- La readiness coupe le trafic.
