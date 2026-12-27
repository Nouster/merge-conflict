---
mot: SUBTOTAL
titre: SUBTOTAL
niveau: 2
voir_aussi: [ROLLUP, SUM, GROUP]
docs:
  - titre: Documentation PostgreSQL – Tables et jointures
    url: https://www.postgresql.org/docs/current/queries-table-expressions.html
defis:
  - affirmation: "Un `SUM` sur toute la table renvoie aussi les sous-totaux."
    reponse: faux
    explication: "Il renvoie un seul total ; additionner les sous-totaux au même `SUM` compte chaque montant deux fois."
    phrase: "Additionner le total général avec les sous-totaux dans le même `SUM` : tout est compté deux fois."
  - affirmation: "Un sous-total se calcule par groupe."
    reponse: vrai
    explication: "C'est la somme d'un groupe, avant le total général."
    phrase: "Un sous-total se calcule par groupe."
---

## Définition

Un **sous-total** est la somme d'un groupe, calculée avant le total général : le total par ville, puis le total de toutes les villes. On l'obtient avec `ROLLUP` dans PostgreSQL, ou avec `UNION ALL` dans SQLite.

## Analogie

Sur une facture, le total par rayon, puis le total à payer.

## En pratique

```sql
CREATE TABLE vente (ville TEXT, montant REAL);
INSERT INTO vente VALUES ('Lyon', 10), ('Lyon', 25), ('Paris', 40);

SELECT ville, SUM(montant) AS total FROM vente GROUP BY ville
UNION ALL
SELECT 'Total', SUM(montant) FROM vente;
```

## Pièges courants

- Additionner le total général avec les sous-totaux dans le même `SUM` : tout est compté deux fois.
- Oublier que `UNION ALL` ne trie pas le résultat : sans `ORDER BY`, l'ordre n'est pas garanti.

## À retenir

- Un sous-total se calcule par groupe.
- Le total général vient après, sur toute la table.
