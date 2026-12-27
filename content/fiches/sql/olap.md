---
mot: OLAP
titre: OLAP
niveau: 3
voir_aussi: [OLTP, CUBE, STARSCHEMA]
docs:
  - titre: ClickHouse – Documentation
    url: https://clickhouse.com/docs
defis:
  - affirmation: "Une requête OLAP agrège souvent des millions de lignes."
    reponse: vrai
    explication: "L'analyse lit beaucoup de lignes pour produire peu de résultats."
    phrase: "OLAP : peu de requêtes qui lisent beaucoup de lignes."
  - affirmation: "OLAP désigne des milliers de petites écritures par seconde."
    reponse: faux
    explication: "Ça décrit OLTP, la base transactionnelle."
    phrase: "Les milliers de petites écritures par seconde relèvent d'OLTP."
---

## Définition

**OLAP** désigne les traitements analytiques : peu de requêtes, mais qui parcourent et agrègent beaucoup de lignes (sommes, moyennes, regroupements). Ils tournent sur des entrepôts en colonnes, séparés de la base transactionnelle (OLTP).

## Analogie

Le bilan annuel d'une entreprise : on ne traite pas chaque facture une à une, on additionne toute l'année.

## En pratique

```text
-- ClickHouse : agrégat sur de très nombreuses lignes
SELECT mois, sum(montant) FROM vente GROUP BY mois;
```

## Pièges courants

- Les milliers de petites écritures par seconde relèvent d'OLTP, pas d'OLAP.
- Une base OLAP n'est pas faite pour des mises à jour ligne à ligne fréquentes.

## À retenir

- OLAP : peu de requêtes qui lisent beaucoup de lignes.
- OLTP : beaucoup de petites transactions.
- Un entrepôt orienté colonnes accélère l'OLAP.
- Les milliers de petites écritures par seconde relèvent d'OLTP.
