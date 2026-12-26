---
mot: "MODE"
titre: "Mode"
niveau: 2
voir_aussi: ["POOL", "PROXIED", "UNIFORM"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Une enum rend les modes lisibles."
    reponse: vrai
    explication: "Plus que `true`."
    phrase: "Une enum plutôt qu'un booléen."
  - affirmation: "Un booléen de mode est toujours clair."
    reponse: faux
    explication: "Il obscurcit."
    phrase: "Multiplier les booléens de mode."
---

## Définition

Un **mode** change le **comportement global** selon un réglage.

## Analogie

Le mode avion.

## En Java

```java
class Config {
    enum Mode { STRICT, LAX }
    Mode mode = Mode.STRICT;   // un choix nommé
}
```

## Pièges courants

- Multiplier les booléens de mode.
- Des modes contradictoires.

## À retenir

- Une enum plutôt qu'un booléen.
- Peu de modes.
