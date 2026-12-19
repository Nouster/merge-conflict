---
mot: ORM
titre: ORM
niveau: 1
voir_aussi: [JPA, ENTITY, TABLE]
docs:
  - titre: Hibernate ORM
    url: https://hibernate.org/orm/
defis:
  - affirmation: "Un ORM remplace la base de données."
    reponse: faux
    explication: "Il fait le pont entre objets et tables."
    phrase: "Croire qu'il supprime le besoin de connaître SQL : les cas complexes y reviennent."
  - affirmation: "Hibernate est un ORM."
    reponse: vrai
    explication: "Il traduit les entités en SQL."
    phrase: "Objets ↔ tables."
---

## Définition

Un **ORM** (« Object-Relational Mapping ») est un **outil qui traduit objets Java et lignes de table**. Tu manipules des objets, il écrit le SQL.

## Analogie

Un interprète : chacun parle sa langue, il fait le pont.

## En Java

```java
Chat felix = new Chat("Felix");
repo.save(felix);   // l'ORM écrit l'INSERT
```

## Pièges courants

- Croire qu'il supprime le besoin de connaître SQL : les cas complexes y reviennent.
- L'ignorer et saturer la base de petites requêtes.

## À retenir

- Objets ↔ tables.
- Hibernate est le plus courant.
