---
mot: "VALIDATOR"
titre: "Validateur"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "`@Valid` déclenche la validation des contraintes."
    reponse: vrai
    explication: "Sur l'argument."
    phrase: "Réutilisable."
  - affirmation: "La validation côté client suffit."
    reponse: faux
    explication: "Non."
    phrase: "Valider dans chaque écran."
---

## Définition

Un **validateur** **vérifie des règles** sur une valeur.

## Analogie

Le contrôle à l'entrée.

## En Java

```java
interface Validator<T> { boolean isValid(T value); }
```

## Pièges courants

- Valider dans chaque écran.
- Messages vagues.

## À retenir

- Réutilisable.
- Aux frontières.
