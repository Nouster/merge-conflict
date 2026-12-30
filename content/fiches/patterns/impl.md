---
mot: "IMPL"
titre: "Implémentation"
niveau: 2
voir_aussi: ["POOL", "PROXIED", "UNIFORM"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Un nom comme `SystemClock` dit plus que `ClockImpl`."
    reponse: vrai
    explication: "Il explique le choix."
    phrase: "Un nom métier est plus parlant."
  - affirmation: "`Impl` est obligatoire en Java."
    reponse: faux
    explication: "C'est une habitude."
    phrase: "Créer une interface avec une seule implémentation sans raison."
---

## Définition

Le suffixe **Impl** désigne l'**implémentation** d'une interface.

## Analogie

Le modèle concret d'un meuble en kit.

## En Java

```java
interface Clock { long now(); }
class ClockImpl implements Clock { public long now() { return 0; } }   // implémentation
```

## Pièges courants

- Créer une interface avec une seule implémentation sans raison.
- Nommer tout `XImpl`.

## À retenir

- Un nom métier est plus parlant.
- Exemple : `SystemClock`.
