---
mot: "BOUNDED"
titre: "Délimité"
niveau: 2
voir_aussi: ["VALUE", "TIMEOUT", "BREAKER"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Un même mot peut avoir un sens différent d'un contexte à l'autre."
    reponse: vrai
    explication: "C'est normal."
    phrase: "Un sens par contexte."
  - affirmation: "Un Bounded Context impose un modèle unique global."
    reponse: faux
    explication: "Il le délimite."
    phrase: "Un modèle unique pour toute l'entreprise."
---

## Définition

Un **Bounded Context** est la **frontière** d'un modèle et de son vocabulaire.

## Analogie

Le mot « client » d'un magasin et d'un tribunal.

## En Java

```java
record SalesCustomer(String name) { }
record SupportCustomer(String ticket) { }   // deux modèles, deux contextes
```

## Pièges courants

- Un modèle unique pour toute l'entreprise.
- Partager les entités entre contextes.

## À retenir

- Un sens par contexte.
- Des traductions aux frontières.
