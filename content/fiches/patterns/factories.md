---
mot: "FACTORIES"
titre: "Fabriques"
niveau: 2
voir_aussi: ["RELEASE", "TOOLKIT", "REUSING"]
docs:
  - titre: "Refactoring.Guru – Patrons de création"
    url: https://refactoring.guru/fr/design-patterns/creational-patterns
defis:
  - affirmation: "Changer de fabrique change toute la famille créée."
    reponse: vrai
    explication: "En une ligne."
    phrase: "Un point de création."
  - affirmation: "Une fabrique utilise les produits métier."
    reponse: faux
    explication: "Elle les crée."
    phrase: "Créer une fabrique pour tout."
---

## Définition

Les **fabriques** concentrent la **création** d'objets.

## Analogie

Des ateliers spécialisés.

## En Java

```java
interface Button { }
interface WidgetFactory { Button button(); }   // une fabrique
```

## Pièges courants

- Créer une fabrique pour tout.
- Y mettre du métier.

## À retenir

- Un point de création.
- Le client ignore les classes.
