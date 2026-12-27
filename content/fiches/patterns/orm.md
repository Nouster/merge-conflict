---
mot: "ORM"
titre: "ORM"
niveau: 2
voir_aussi: ["POOL", "PROXIED", "UNIFORM"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Le problème N+1 vient souvent d'un chargement paresseux."
    reponse: vrai
    explication: "Une requête par ligne."
    phrase: "Gagne du code."
  - affirmation: "Un ORM rend le SQL inutile à connaître."
    reponse: faux
    explication: "Il faut le lire."
    phrase: "Ignorer le SQL généré."
---

## Définition

Un **ORM** **fait correspondre objets et tables**.

## Analogie

Un traducteur entre deux langues.

## En Java

```java
class User {
    Long id;       // colonne id
    String name;   // colonne name
}
```

## Pièges courants

- Ignorer le SQL généré.
- Charger tout en paresseux sans y penser.

## À retenir

- Gagne du code.
- Surveiller les requêtes.
