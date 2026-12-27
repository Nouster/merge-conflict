---
mot: FILTER
titre: FILTER
niveau: 2
voir_aussi: [WHERE, AGGREGATE, HAVING]
docs:
  - titre: Documentation SQLite – Fonctions d'agrégation
    url: https://www.sqlite.org/lang_aggfunc.html
defis:
  - affirmation: "`FILTER` restreint toutes les colonnes du `SELECT`."
    reponse: faux
    explication: "Elle ne s'applique qu'à l'agrégat qui la suit."
    phrase: "Croire qu'elle filtre toute la requête : elle ne s'applique qu'à l'agrégat qui la suit."
  - affirmation: "On peut écrire `COUNT(*) FILTER (WHERE condition)` dans SQLite."
    reponse: vrai
    explication: "SQLite accepte cette clause dans les versions récentes."
    phrase: "`agregat(...) FILTER (WHERE condition)`."
---

## Définition

La clause **`FILTER`** limite un seul agrégat à certaines lignes, sans toucher aux autres colonnes du même `SELECT`. Elle évite de répéter la requête ou d'écrire un `CASE` dans chaque fonction.

## Analogie

Compter tous les élèves de la classe, puis seulement ceux qui ont la moyenne, sur la même feuille.

## En pratique

```sql
CREATE TABLE commande (id INTEGER, statut TEXT, total REAL);
INSERT INTO commande VALUES (1, 'payee', 20), (2, 'annulee', 5), (3, 'payee', 12);

SELECT COUNT(*) AS toutes,
       COUNT(*) FILTER (WHERE statut = 'payee') AS payees,
       SUM(total) FILTER (WHERE statut = 'payee') AS montant_paye
FROM commande;
```

## Pièges courants

- Croire qu'elle filtre toute la requête : elle ne s'applique qu'à l'agrégat qui la suit.
- Utiliser `FILTER` dans MySQL : la clause n'existe pas, on garde `SUM(CASE WHEN … THEN … END)`.

## À retenir

- `agregat(...) FILTER (WHERE condition)`.
- Pour MySQL, on garde `CASE` à la place.
