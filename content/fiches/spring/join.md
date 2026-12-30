---
mot: JOIN
titre: "Jointure (join)"
niveau: 1
voir_aussi: ["SQL", "COUNT"]
docs:
  - titre: "Spring Data JPA – Reference"
    url: https://docs.spring.io/spring-data/jpa/reference/index.html
defis:
  - affirmation: "Une jointure relie deux tables par une condition ON."
    reponse: vrai
    explication: "La clause ON définit la correspondance."
    phrase: "Relie deux tables"
  - affirmation: "JOIN ne peut relier que deux tables identiques."
    reponse: faux
    explication: "Les deux tables peuvent avoir des structures différentes."
    phrase: "Relie deux tables"
---

## Définition

Une **jointure** combine les lignes de deux tables qui se correspondent selon une condition.

## Analogie

Comme associer chaque commande à la fiche du client qui l'a passée.

## En pratique

```text
SELECT c.nom, o.total
FROM client c
JOIN commande o ON o.client_id = c.id;
```

## Pièges courants

- Oublier la condition `ON` : chaque ligne est combinée avec toutes les autres.
- Croire que `JOIN` n'existe qu'en JPQL : il vient de SQL.

## À retenir

- Relie deux tables
- La condition ON sert de lien
