---
mot: MATERIAL
titre: MATERIAL
niveau: 2
voir_aussi: [SNAPSHOT]
docs:
  - titre: Documentation PostgreSQL – CREATE MATERIALIZED VIEW
    url: https://www.postgresql.org/docs/current/sql-creatematerializedview.html
defis:
  - affirmation: "Une vue matérialisée se met à jour à chaque lecture."
    reponse: faux
    explication: "Son résultat est stocké et reste figé jusqu'à un rafraîchissement."
    phrase: "Croire qu'une vue matérialisée se met à jour seule : il faut lancer `REFRESH MATERIALIZED VIEW` (PostgreSQL)."
  - affirmation: "Une vue matérialisée stocke le résultat d'une requête sur disque."
    reponse: vrai
    explication: "C'est ce qui la rend rapide à lire."
    phrase: "Une vue matérialisée stocke le résultat d'une requête sur disque."
---

## Définition

**Materialized** (en français, vue matérialisée) désigne une vue dont le résultat est stocké sur disque au lieu d'être recalculé à chaque lecture. Elle est rapide à lire, mais ses données restent figées jusqu'au prochain rafraîchissement.

## Analogie

Une photo d'un tableau d'affichage : elle est fidèle à l'instant où elle a été prise, et il faut la reprendre pour montrer les nouveautés.

## En pratique

```text
-- PostgreSQL (SQLite n'a pas de vues matérialisées)
CREATE MATERIALIZED VIEW ventes_par_ville AS
  SELECT ville, SUM(montant) AS total
  FROM commande
  GROUP BY ville;

REFRESH MATERIALIZED VIEW ventes_par_ville;
```

## Pièges courants

- Croire qu'une vue matérialisée se met à jour seule : il faut lancer `REFRESH MATERIALIZED VIEW` (PostgreSQL).
- Confondre avec une vue simple, qui se recalcule à chaque lecture.

## À retenir

- Une vue matérialisée stocke le résultat d'une requête sur disque.
- Elle se rafraîchit à la demande, pas automatiquement.
- Elle échange de la fraîcheur des données contre la vitesse de lecture.
