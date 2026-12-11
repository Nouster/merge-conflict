---
mot: LAG
titre: LAG
niveau: 3
voir_aussi: [LEAD, OVER, FENETRE]
docs:
  - titre: Documentation SQLite – Fonctions de fenêtre intégrées
    url: https://www.sqlite.org/windowfunctions.html#built_in_window_functions
defis:
  - affirmation: "`LAG` renvoie 0 sur la première ligne."
    reponse: faux
    explication: "Elle renvoie `NULL`, ou la valeur par défaut donnée en troisième argument."
    phrase: "Sur la première ligne, `LAG` renvoie `NULL` ou la valeur par défaut donnée."
  - affirmation: "`LAG` évite une auto-jointure pour comparer une ligne à la précédente."
    reponse: vrai
    explication: "Une seule lecture de la table."
    phrase: "`LAG` évite une auto-jointure pour comparer une ligne à la précédente."
---

## Définition

**`LAG(colonne)`** lit la valeur de la **ligne précédente** dans l'ordre de la fenêtre. On s'en sert pour calculer une variation d'un jour à l'autre.

## Analogie

Comparer le relevé du compteur d'eau avec celui du mois dernier.

## En pratique

```sql
CREATE TABLE cours (jour TEXT, prix REAL);
INSERT INTO cours VALUES ('2026-12-01', 100), ('2026-12-02', 104), ('2026-12-03', 101);
SELECT jour, prix,
  prix - LAG(prix) OVER (ORDER BY jour) AS variation   -- NULL, 4, -3
FROM cours;
```

## Pièges courants

- Oublier l'`ORDER BY` de la fenêtre : « précédente » ne veut plus rien dire.
- Oublier la première ligne, qui n'a pas de précédente.

## À retenir

- `LAG` évite une auto-jointure pour comparer une ligne à la précédente.
- Sur la première ligne, `LAG` renvoie `NULL` ou la valeur par défaut donnée.
