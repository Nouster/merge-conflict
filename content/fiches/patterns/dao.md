---
mot: "DAO"
titre: "DAO"
niveau: 1
voir_aussi: ["ADAPT", "DTO", "SERVICE"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Un DAO se remplace par un faux dans les tests."
    reponse: vrai
    explication: "Grâce à l'interface."
    phrase: "Le SQL reste dans le DAO."
  - affirmation: "Le DAO affiche les pages."
    reponse: faux
    explication: "Il accède aux données."
    phrase: "Y mettre les règles métier."
---

## Définition

Un **DAO** **isole l'accès à la base** derrière des méthodes simples.

## Analogie

Le magasinier qui seul va dans la réserve.

## En Java

```java
interface UserDao {
    String findName(long id);   // le reste du code ignore le SQL
}
```

## Pièges courants

- Y mettre les règles métier.
- Exposer des objets liés à la base partout.

## À retenir

- Le SQL reste dans le DAO.
- Le métier l'appelle par une interface.
