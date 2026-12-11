---
mot: SUM
titre: SUM
niveau: 1
voir_aussi: [AVG, COUNT, MIN, MAX]
docs:
  - titre: Documentation SQLite – Fonctions d'agrégat
    url: https://www.sqlite.org/lang_aggfunc.html
defis:
  - affirmation: "`SUM` sur une table vide renvoie 0."
    reponse: faux
    explication: "Elle renvoie `NULL` ; `TOTAL()` ou `COALESCE(SUM(x), 0)` donne 0."
    phrase: "Attendre 0 quand aucune ligne ne passe : `SUM` renvoie `NULL`."
  - affirmation: "`SUM` ignore les valeurs `NULL`."
    reponse: vrai
    explication: "Elles ne comptent ni comme 0 ni comme erreur."
    phrase: "`SUM` ignore les valeurs `NULL`."
---

## Définition

**`SUM(colonne)`** additionne les valeurs d'une colonne de nombres et renvoie **le total**.

## Analogie

La touche « total » d'une caisse enregistreuse.

## En pratique

```sql
CREATE TABLE vente (montant REAL);
INSERT INTO vente VALUES (10), (25.5), (NULL);
SELECT SUM(montant) FROM vente;              -- 35.5
SELECT SUM(montant) FROM vente WHERE 0;      -- NULL : aucune ligne
```

## Pièges courants

- Attendre 0 quand aucune ligne ne passe : `SUM` renvoie `NULL`.
- Additionner une colonne rangée en texte : le résultat devient faux ou surprenant.

## À retenir

- `SUM` renvoie le total d'une colonne.
- `SUM` ignore les valeurs `NULL`.
