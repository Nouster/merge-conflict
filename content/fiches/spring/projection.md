---
mot: PROJECTION
titre: Projection
niveau: 2
voir_aussi: [ENTITY, REPOSITORY, JPQL]
docs:
  - titre: Spring Data JPA – Projections
    url: https://docs.spring.io/spring-data/jpa/reference/repositories/projections.html
defis:
  - affirmation: "Une projection charge toujours l'entité complète."
    reponse: faux
    explication: "Elle ne lit que les champs demandés."
    phrase: "Charger l'entité entière pour afficher une liste de noms : requêtes lourdes inutiles."
  - affirmation: "Une interface avec un seul accesseur peut servir de projection."
    reponse: vrai
    explication: "Spring ne lit que ce champ."
    phrase: "Moins de colonnes lues."
---

## Définition

Une **projection** **ne lit que certains champs** d'une entité : une interface ou un record décrit ce qu'on veut, la requête ne charge pas le reste.

## Analogie

Demander seulement le nom et la ville sur une fiche, sans photocopier tout le dossier.

## En Java

```java
interface ChatNom { String getNom(); }             // lit seulement la colonne `nom`

interface ChatRepo extends JpaRepository<Chat, Long> {
    List<ChatNom> findByAgeGreaterThan(int age);
}
```

## Pièges courants

- Charger l'entité entière pour afficher une liste de noms : requêtes lourdes inutiles.
- Utiliser une projection sur une entité qu'on veut ensuite modifier : elle n'est pas gérée.

## À retenir

- Moins de colonnes lues.
- Une projection est pour la lecture.
