---
mot: "REUSING"
titre: "Réutilisation"
niveau: 2
voir_aussi: ["RELEASE", "TOOLKIT", "MUTEX"]
docs:
  - titre: "Refactoring.Guru – Patrons de création"
    url: https://refactoring.guru/fr/design-patterns/creational-patterns
defis:
  - affirmation: "Un objet rendu à un pool doit être remis à zéro."
    reponse: vrai
    explication: "Sinon l'état fuit."
    phrase: "Réinitialiser avant réemploi."
  - affirmation: "Un objet réutilisé garde utilement l'état précédent."
    reponse: faux
    explication: "Il faut l'effacer."
    phrase: "Réutiliser un objet avec son ancien état."
---

## Définition

La **réutilisation** : **employer à nouveau** un objet ou un composant existant.

## Analogie

Rincer et réemployer un bocal.

## En Java

```java
class Cache {
    static final String OK = "ok";   // instance réutilisée
}
```

## Pièges courants

- Réutiliser un objet avec son ancien état.
- Réutiliser à tout prix.

## À retenir

- Réinitialiser avant réemploi.
- Partager l'immuable.
