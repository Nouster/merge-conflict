---
mot: CTE
titre: CTE
niveau: 2
voir_aussi: [SOUSREQUETE, RECURSIVE]
docs:
  - titre: Documentation PostgreSQL – WITH (CTE)
    url: https://www.postgresql.org/docs/current/queries-with.html
defis:
  - affirmation: "Une CTE reste dans la base après la requête."
    reponse: faux
    explication: "Elle n'existe que pendant l'exécution de la requête qui la déclare."
    phrase: "Oublier que la CTE n'existe que le temps de la requête."
  - affirmation: "Une CTE se déclare avec WITH avant le SELECT."
    reponse: vrai
    explication: "C'est la syntaxe standard pour nommer une sous-requête."
    phrase: "Une CTE se déclare avec `WITH` avant le `SELECT`."
---

## Définition

**Une CTE** (*common table expression*) est une sous-requête nommée, écrite avant le `SELECT` grâce à `WITH`. Elle rend une requête lisible en découpant le calcul en étapes, et une même CTE peut être utilisée plusieurs fois dans la requête.

## Analogie

Une recette : les préparations intermédiaires sont notées à part (« la pâte », « la crème ») avant la présentation du plat final.

## En pratique

```sql
CREATE TABLE commande (client TEXT, montant REAL);
INSERT INTO commande VALUES ('Ada', 30), ('Ada', 45), ('Alan', 20);

WITH total_client AS (
  SELECT client, SUM(montant) AS total
  FROM commande
  GROUP BY client
)
SELECT client, total
FROM total_client
WHERE total > 25;
```

## Pièges courants

- Croire qu'une CTE est toujours calculée une seule fois : selon le moteur, elle peut être recalculée à chaque utilisation.
- Oublier que la CTE n'existe que le temps de la requête.

## À retenir

- Une CTE se déclare avec `WITH` avant le `SELECT`.
- Elle sert à découper une requête en étapes lisibles.
- Une `WITH RECURSIVE` permet de parcourir une hiérarchie.
