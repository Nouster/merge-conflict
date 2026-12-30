---
mot: "WRAPPING"
titre: "Enveloppement"
niveau: 2
voir_aussi: ["PATTERN", "CLASS"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "Décorateur, adaptateur et proxy enveloppent un objet."
    reponse: vrai
    explication: "Avec des buts distincts."
    phrase: "Même geste, buts différents."
  - affirmation: "Envelopper modifie la classe d'origine."
    reponse: faux
    explication: "Non."
    phrase: "Confondre les intentions des patrons."
---

## Définition

**Envelopper** : ajouter **une couche autour** d'un objet existant.

## Analogie

Un papier cadeau.

## En Java

```java
class Around implements Runnable {
    Runnable inner = () -> { };
    public void run() { inner.run(); }   // enveloppe
}
```

## Pièges courants

- Confondre les intentions des patrons.
- Trop de couches.

## À retenir

- Même geste, buts différents.
- L'intérieur reste intact.
