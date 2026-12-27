---
mot: "USE"
titre: "Utiliser"
niveau: 2
voir_aussi: ["POOL", "PROXIED", "UNIFORM"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Un cas d'utilisation décrit une intention de l'acteur."
    reponse: vrai
    explication: "Pas un écran."
    phrase: "Un but par cas."
  - affirmation: "Un cas d'utilisation décrit une table de base."
    reponse: faux
    explication: "Il décrit un but."
    phrase: "Le nommer d'après la technique."
---

## Définition

« Use » comme dans **use case** : ce qu'un acteur **veut accomplir**.

## Analogie

La fiche « commander un plat ».

## En Java

```java
interface PlaceOrder { void execute(String dish); }   // un cas d'utilisation
```

## Pièges courants

- Le nommer d'après la technique.
- Y mettre plusieurs intentions.

## À retenir

- Un but par cas.
- Il parle métier.
