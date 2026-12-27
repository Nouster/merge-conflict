---
mot: PROBLEM
titre: "Problème N+1"
niveau: 2
voir_aussi: ["OPTIMISTIC", "COMMAND"]
docs:
  - titre: "Spring Data JPA – Reference"
    url: https://docs.spring.io/spring-data/jpa/reference/index.html
defis:
  - affirmation: "Le problème N+1 multiplie les requêtes avec le nombre de parents."
    reponse: vrai
    explication: "Chaque parent déclenche sa propre requête sur les enfants."
    phrase: "Repérer les boucles qui touchent des relations lazy."
  - affirmation: "Le problème N+1 ne concerne que les bases NoSQL."
    reponse: faux
    explication: "Il est fréquent avec JPA et le chargement lazy."
    phrase: "Le problème n'apparaît pas toujours en test, avec peu de données."
---

## Définition

Anomalie où **une requête** pour lister les parents est suivie d'**une requête par parent** pour charger ses enfants.

## Analogie

Comme appeler chaque élève de la classe un par un, au lieu de faire une seule annonce.

## En Java

```java
List<Auteur> auteurs = repo.findAll(); // 1 requête
auteurs.forEach(a -> a.getLivres().size()); // une requête par auteur
```

## Pièges courants

- Le problème n'apparaît pas toujours en test, avec peu de données.
- Le fetch join règle ce cas, mais peut fausser la pagination.

## À retenir

- Repérer les boucles qui touchent des relations lazy.
- Un fetch join ou un @EntityGraph le corrige.
