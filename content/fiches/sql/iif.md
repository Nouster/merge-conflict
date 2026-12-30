---
mot: IIF
titre: IIF
niveau: 3
voir_aussi: [CASE, COALESCE, NULLIF]
docs:
  - titre: Microsoft – IIF (Transact-SQL)
    url: https://learn.microsoft.com/en-us/sql/t-sql/functions/iif-transact-sql
defis:
  - affirmation: "IIF existe dans PostgreSQL, comme dans SQL Server."
    reponse: faux
    explication: "IIF est propre à SQL Server (et Access) ; PostgreSQL utilise CASE."
    phrase: "IIF n'existe pas dans PostgreSQL : on utilise CASE WHEN."
  - affirmation: "IIF(condition, valeur_vraie, valeur_fausse) renvoie l'une des deux valeurs selon la condition."
    reponse: vrai
    explication: "C'est un CASE à deux branches, écrit en une seule fonction."
    phrase: "renvoie une valeur selon une condition"
---

## Définition

**`IIF(condition, vraie, fausse)`** renvoie une valeur selon une condition : c'est un `CASE` raccourci à **deux branches**. La fonction vient de SQL Server et d'Access.

## Analogie

Un tri à la poste : lettre affranchie d'un côté, sinon de l'autre. Dès qu'il y a plus de deux cas, le tri devient une cascade de questions.

## En pratique

```text
SELECT nom, IIF(stock > 0, 'disponible', 'épuisé') AS etat
FROM produit;
```

## Pièges courants

- IIF n'existe pas dans PostgreSQL : on utilise CASE WHEN.
- Enchaîner des IIF pour plus de deux cas : CASE est plus lisible.

## À retenir

- IIF renvoie une valeur selon une condition, à deux branches.
- Syntaxe propre à SQL Server et Access.
- Pour rester portable, préférer CASE WHEN.
