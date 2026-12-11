---
mot: OVER
titre: Fonctions de fenêtre (OVER)
niveau: 3
voir_aussi: [AGREGAT, TRI, HAVING]
docs:
  - titre: Documentation PostgreSQL – Window Functions
    url: https://www.postgresql.org/docs/current/tutorial-window.html
defis:
  - affirmation: "On peut filtrer sur une fonction de fenêtre directement dans le `WHERE`."
    reponse: faux
    explication: "Elle n'est pas encore calculée : il faut une sous-requête ou un `WITH`."
    phrase: "Filtrer sur la fonction de fenêtre dans le `WHERE` : elle n'est pas encore calculée, il faut une sous-requête ou un `WITH`."
  - affirmation: "`OVER` calcule sur un groupe sans fusionner les lignes."
    reponse: vrai
    explication: "Contrairement à `GROUP BY`."
    phrase: "Calcule sur un groupe sans fusionner les lignes."
---

## Définition

**`OVER`** transforme une fonction en **fonction de fenêtre** : elle calcule sur un groupe de lignes **sans les fusionner**. Chaque ligne garde sa place et reçoit, par exemple, son rang ou un cumul. `PARTITION BY` découpe les groupes, `ORDER BY` fixe l'ordre dans chacun.

## Analogie

Le classement d'une course affiché à côté de chaque coureur : on voit tout le monde, et chacun connaît son rang.

## En pratique

```sql
CREATE TABLE client (id INTEGER PRIMARY KEY, nom TEXT);
CREATE TABLE commande (id INTEGER PRIMARY KEY, client_id INTEGER REFERENCES client(id), montant REAL, date TEXT);
INSERT INTO client VALUES (1, 'Ada'), (2, 'Alan');
INSERT INTO commande VALUES (10, 1, 42, '2026-12-01'), (11, 1, 8, '2026-12-02'), (12, 2, 5, '2026-12-02');

SELECT client_id, date, montant,
       SUM(montant) OVER (PARTITION BY client_id ORDER BY date) AS cumul
FROM commande;   -- chaque ligne garde sa place, avec son cumul
```

## Pièges courants

- Utiliser `GROUP BY` pour un rang : on perd le détail des lignes.
- Filtrer sur la fonction de fenêtre dans le `WHERE` : elle n'est pas encore calculée, il faut une sous-requête ou un `WITH`.

## À retenir

- Calcule sur un groupe sans fusionner les lignes.
- `PARTITION BY` + `ORDER BY`.
- Rangs, cumuls, moyennes glissantes.
