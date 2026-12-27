---
mot: DML
titre: DML
niveau: 2
voir_aussi: [DDL, INSERT]
docs:
  - titre: Documentation PostgreSQL – manipulation des données
    url: https://www.postgresql.org/docs/current/dml.html
defis:
  - affirmation: "DELETE modifie la structure de la table."
    reponse: faux
    explication: "DELETE retire des lignes ; ce sont les commandes DDL qui changent la structure."
    phrase: "Confondre DML et DDL : `DROP TABLE` change la structure, pas les lignes."
  - affirmation: "INSERT, UPDATE et DELETE font partie du DML."
    reponse: vrai
    explication: "Ces trois commandes changent les lignes d'une table."
    phrase: "`INSERT`, `UPDATE` et `DELETE` font partie du DML."
---

## Définition

**DML** (*Data Manipulation Language*) regroupe les commandes qui modifient les lignes d'une table : `INSERT`, `UPDATE` et `DELETE`. Il s'oppose au DDL, qui change la structure (`CREATE`, `ALTER`, `DROP`).

## Analogie

Le personnel d'un guichet qui ajoute, corrige ou retire des fiches dans un classeur, sans toucher à la forme des étagères.

## En pratique

```sql
CREATE TABLE stock (produit TEXT, quantite INTEGER);
INSERT INTO stock (produit, quantite) VALUES ('clé', 5), ('vis', 40);
UPDATE stock SET quantite = quantite - 1 WHERE produit = 'clé';
DELETE FROM stock WHERE quantite = 0;

SELECT produit, quantite
FROM stock;
```

## Pièges courants

- Oublier le `WHERE` d'un `UPDATE` ou d'un `DELETE` : la commande touche alors toutes les lignes.
- Confondre DML et DDL : `DROP TABLE` change la structure, pas les lignes.

## À retenir

- `INSERT`, `UPDATE` et `DELETE` font partie du DML.
- Toujours vérifier le `WHERE` avant d'exécuter un `DELETE`.
- Le DDL crée ou modifie les objets, le DML les remplit.
