---
mot: JPQL
titre: JPQL
niveau: 2
voir_aussi: [ENTITY, REPOSITORY, TABLE]
docs:
  - titre: Jakarta Persistence – Query Language
    url: https://jakarta.ee/specifications/persistence/3.1/jakarta-persistence-spec-3.1#a4665
defis:
  - affirmation: "JPQL interroge directement les tables et colonnes de la base."
    reponse: faux
    explication: "Il interroge les entités et leurs attributs Java."
    phrase: "Écrire les noms de colonnes ou de tables : la requête échoue."
  - affirmation: "Une requête JPQL s'écrit avec les noms de classes et d'attributs."
    reponse: vrai
    explication: "Elle est ensuite traduite en SQL."
    phrase: "Il parle des entités, pas des tables."
---

## Définition

**JPQL** est le **langage de requête de JPA** : on écrit `SELECT c FROM Chat c WHERE c.age > 3` avec les **noms de classes et d'attributs**, JPA le traduit en SQL pour la base.

## Analogie

Commander à un restaurant par le nom des plats du menu, pas par les ingrédients en cuisine.

## En Java

```java
interface ChatRepo extends JpaRepository<Chat, Long> {
    @Query("SELECT c FROM Chat c WHERE c.age > :age")     // `Chat`, pas la table `chats`
    List<Chat> plusAgesQue(int age);
}
```

## Pièges courants

- Écrire les noms de colonnes ou de tables : la requête échoue.
- Le confondre avec le SQL natif (`nativeQuery = true`) qui, lui, vise les tables.

## À retenir

- Il parle des entités, pas des tables.
- Traduit en SQL par JPA.
