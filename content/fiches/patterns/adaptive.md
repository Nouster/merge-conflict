---
mot: "ADAPTIVE"
titre: "Adaptatif"
niveau: 2
voir_aussi: ["POOL", "PROXIED", "UNIFORM"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "La limite baisse quand les erreurs montent."
    reponse: vrai
    explication: "Puis remonte."
    phrase: "Mesurer puis ajuster."
  - affirmation: "Un réglage adaptatif est fixe."
    reponse: faux
    explication: "Il varie."
    phrase: "Osciller sans amortissement."
---

## Définition

Un réglage **adaptatif** **change selon la mesure** du système.

## Analogie

Un régulateur de vitesse.

## En Java

```java
class Limit {
    int max = 10;
    void onError() { max = Math.max(1, max / 2); }   // s'ajuste
}
```

## Pièges courants

- Osciller sans amortissement.
- Se fier à une mesure bruitée.

## À retenir

- Mesurer puis ajuster.
- Bornes mini et maxi.
