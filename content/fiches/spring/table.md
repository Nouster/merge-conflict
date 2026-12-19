---
mot: TABLE
titre: Table
niveau: 1
voir_aussi: [ENTITY, JPA, HIBERNATE]
docs:
  - titre: Spring Boot – SQL Databases
    url: https://docs.spring.io/spring-boot/reference/data/sql.html
defis:
  - affirmation: "Une table SQL contient un seul objet."
    reponse: faux
    explication: "Elle contient plusieurs lignes."
    phrase: "Oublier de la créer : l'application plante au premier accès."
  - affirmation: "Une entité se range dans une table."
    reponse: vrai
    explication: "Chaque champ devient une colonne."
    phrase: "Une table, des lignes, des colonnes."
---

## Définition

Une **table** est la **grille de lignes et de colonnes** d'une base relationnelle. Une entité JPA s'y range : une ligne par objet.

## Analogie

Un tableur : des colonnes aux titres fixes, une ligne par enregistrement.

## En pratique

```sql
CREATE TABLE chat (
    id  BIGINT PRIMARY KEY,
    nom VARCHAR(50)
);
```

## Pièges courants

- Oublier de la créer : l'application plante au premier accès.
- Modifier l'entité sans la table : les colonnes ne correspondent plus.

## À retenir

- Une table, des lignes, des colonnes.
- Une entité ↔ une table.
