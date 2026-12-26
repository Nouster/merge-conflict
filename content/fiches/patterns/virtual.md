---
mot: "VIRTUAL"
titre: "Virtuel"
niveau: 2
voir_aussi: ["POOL", "PROXIED", "UNIFORM"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "L'objet réel n'existe qu'au premier usage."
    reponse: vrai
    explication: "Gain au démarrage."
    phrase: "Paresseux."
  - affirmation: "Le proxy virtuel crée tout au démarrage."
    reponse: faux
    explication: "Il attend."
    phrase: "Créer l'objet dans le constructeur du proxy."
---

## Définition

Un **proxy virtuel** **diffère la création** d'un objet coûteux.

## Analogie

Un bon de livraison avant le meuble.

## En Java

```java
interface Image { void draw(); }
class LazyImage implements Image {
    private Image real;
    public void draw() { if (real == null) real = () -> { }; real.draw(); }   // créé au besoin
}
```

## Pièges courants

- Créer l'objet dans le constructeur du proxy.
- Oublier la concurrence.

## À retenir

- Paresseux.
- Même interface.
