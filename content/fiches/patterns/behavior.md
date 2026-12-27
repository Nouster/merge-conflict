---
mot: "BEHAVIOR"
titre: "Comportement"
niveau: 3
voir_aussi: ["PATTERN", "CLASS"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "Les patrons comportementaux répartissent les responsabilités entre objets."
    reponse: vrai
    explication: "Communication."
    phrase: "Données et comportement ensemble."
  - affirmation: "Le comportement est un champ."
    reponse: faux
    explication: "C'est une méthode."
    phrase: "Réduire un objet à ses données."
---

## Définition

Le **comportement** d'un objet est ce qu'il **fait** quand on l'appelle.

## Analogie

Les gestes d'un métier.

## En Java

```java
class Bell { void ring() { } }
```

## Pièges courants

- Réduire un objet à ses données.
- Disperser le comportement.

## À retenir

- Données et comportement ensemble.
- Patrons comportementaux.
