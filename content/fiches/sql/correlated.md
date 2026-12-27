---
mot: CORRELATED
titre: CORRELATED
niveau: 2
voir_aussi: [SOUSREQUETE, EXISTS, JOINTURE]
docs:
  - titre: Documentation PostgreSQL – Expressions de sous-requête
    url: https://www.postgresql.org/docs/current/functions-subquery.html
defis:
  - affirmation: "Une sous-requête corrélée n'est évaluée qu'une seule fois."
    reponse: faux
    explication: "Elle dépend de chaque ligne externe, donc elle est logiquement recalculée pour chacune."
    phrase: "Croire qu'elle n'est calculée qu'une fois : elle est réévaluée pour chaque ligne externe."
  - affirmation: "Une sous-requête corrélée cite une colonne de la requête externe."
    reponse: vrai
    explication: "C'est ce qui la rend corrélée."
    phrase: "Une sous-requête corrélée cite une colonne de la requête externe."
---

## Définition

Une **sous-requête corrélée** cite une colonne de la requête englobante, donc elle dépend de chaque ligne externe. Elle est logiquement réévaluée pour chaque ligne, ce qui peut coûter cher sur une grande table.

## Analogie

Demander à chaque élève de comparer sa note à la moyenne de sa propre classe : la moyenne change avec l'élève.

## En pratique

```sql
CREATE TABLE produit (id INTEGER PRIMARY KEY, nom TEXT, categorie TEXT, prix REAL);
INSERT INTO produit VALUES (1,'Stylo','papeterie',2), (2,'Sac','maroquinerie',35), (3,'Cahier','papeterie',5);

-- Produits plus chers que la moyenne de leur catégorie : Cahier
SELECT p.nom
FROM produit p
WHERE p.prix > (SELECT AVG(q.prix) FROM produit q WHERE q.categorie = p.categorie);
```

## Pièges courants

- Croire qu'elle n'est calculée qu'une fois : elle est réévaluée pour chaque ligne externe.
- Écrire `categorie` sans préfixe dans la sous-requête : c'est la colonne la plus proche qui est prise, et la condition peut devenir toujours vraie.

## À retenir

- Une sous-requête corrélée cite une colonne de la requête externe.
- Elle est réévaluée pour chaque ligne externe.
