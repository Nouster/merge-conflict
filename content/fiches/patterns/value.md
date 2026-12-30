---
mot: "VALUE"
titre: "Valeur"
niveau: 2
voir_aussi: ["TIMEOUT", "BREAKER", "PRESENTER"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Deux objets valeur au même contenu sont égaux."
    reponse: vrai
    explication: "Un record le donne."
    phrase: "Égalité par contenu."
  - affirmation: "Un Value Object se distingue par un identifiant."
    reponse: faux
    explication: "C'est une entité."
    phrase: "Lui donner un identifiant."
---

## Définition

Un **Value Object** est **défini par ses valeurs**, sans identité, et immuable.

## Analogie

Deux billets de 10 euros valent pareil.

## En Java

```java
record Money(int amount, String currency) { }   // égalité par contenu
```

## Pièges courants

- Lui donner un identifiant.
- Le rendre modifiable.

## À retenir

- Égalité par contenu.
- On le remplace au lieu de le modifier.
