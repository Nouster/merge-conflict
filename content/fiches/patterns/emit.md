---
mot: "EMIT"
titre: "Émettre"
niveau: 2
voir_aussi: ["POOL", "PROXIED", "UNIFORM"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Émettre sans abonné peut perdre la valeur."
    reponse: vrai
    explication: "Selon le flux."
    phrase: "Le producteur émet."
  - affirmation: "Émettre attend forcément une réponse."
    reponse: faux
    explication: "Non."
    phrase: "Émettre après la fermeture."
---

## Définition

**Émettre**, c'est **pousser un événement** dans un flux.

## Analogie

Lancer une annonce au micro.

## En Java

```java
class Emitter {
    java.util.List<java.util.function.Consumer<String>> subs = new java.util.ArrayList<>();
    void emit(String v) { subs.forEach(s -> s.accept(v)); }
}
```

## Pièges courants

- Émettre après la fermeture.
- Émettre plus vite que la consommation.

## À retenir

- Le producteur émet.
- La contre-pression limite.
