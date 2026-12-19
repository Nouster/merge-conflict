---
mot: ENTITY
titre: Entité
niveau: 1
voir_aussi: [JPA, TABLE, REPOSITORY]
docs:
  - titre: Spring – Accessing Data with JPA
    url: https://spring.io/guides/gs/accessing-data-jpa/
defis:
  - affirmation: "Une entité se déclare sans clé primaire."
    reponse: faux
    explication: "Il faut un champ annoté `@Id`."
    phrase: "Oublier `@Id` : JPA refuse de démarrer."
  - affirmation: "Un objet d'une entité correspond à une ligne de table."
    reponse: vrai
    explication: "Chaque champ devient une colonne."
    phrase: "Une classe, une table."
---

## Définition

Une **entité** est une **classe annotée `@Entity`** dont chaque objet correspond à une ligne d'une table. Ses champs deviennent les colonnes.

## Analogie

Une fiche d'un classeur : une fiche par ligne, des rubriques pour les colonnes.

## En Java

```java
@Entity
class Chat {
    @Id @GeneratedValue Long id;
    String nom;
}
```

## Pièges courants

- Oublier `@Id` : JPA refuse de démarrer.
- Mettre une logique lourde dans l'entité : elle ne décrit que les données.

## À retenir

- Une classe, une table.
- Un champ `@Id` obligatoire.
