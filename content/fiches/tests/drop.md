---
mot: DROP
titre: DROP TABLE
niveau: 2
voir_aussi: [DATABASE, DELETE, TEARDOWN, ROLE]
docs:
  - titre: PostgreSQL – DROP TABLE
    url: https://www.postgresql.org/docs/current/sql-droptable.html
defis:
  - affirmation: "Après `DELETE`, la structure de la table existe toujours."
    reponse: vrai
    explication: "Seules les lignes partent."
    phrase: "Après `DELETE`, la structure de la table existe toujours."
  - affirmation: "Sur toutes les bases, un rollback annule à coup sûr cet ordre."
    reponse: faux
    explication: "MySQL le valide d'office."
    phrase: "Compter sur le rollback alors que certaines bases valident d'office cet ordre."
---

## Définition

`DROP` **supprime l'objet lui-même**, structure et données. En test, il sert au nettoyage complet d'un schéma jetable, jamais d'une base partagée.

## Analogie

Démolir l'étagère au lieu d'en retirer les livres.

## En pratique

```text
-- base de test jetable
CREATE TABLE commande (id INT);
INSERT INTO commande VALUES (1);
DELETE FROM commande;               -- la table reste
DROP TABLE IF EXISTS commande;      -- la table disparaît
```

## Pièges courants

- Lancer un nettoyage destructeur sur la mauvaise base.
- Compter sur le rollback alors que certaines bases valident d'office cet ordre.

## À retenir

- Après `DELETE`, la structure de la table existe toujours.
- Réserver à des bases jetables.
