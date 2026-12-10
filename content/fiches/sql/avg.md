---
mot: AVG
titre: AVG
niveau: 1
voir_aussi: [SUM, COUNT, ROUND]
docs:
  - titre: Documentation SQLite – Fonctions d'agrégat
    url: https://www.sqlite.org/lang_aggfunc.html
defis:
  - affirmation: "`AVG` compte une valeur `NULL` comme un zéro."
    reponse: faux
    explication: "Elle l'ignore : la moyenne porte sur les valeurs présentes."
    phrase: "Croire qu'un `NULL` compte comme un zéro : il est simplement ignoré."
  - affirmation: "`AVG` renvoie toujours un nombre à virgule."
    reponse: vrai
    explication: "La moyenne de 1 et 2 vaut 1,5."
    phrase: "`AVG` renvoie un nombre à virgule."
---

## Définition

**`AVG(colonne)`** calcule la **moyenne** des valeurs d'une colonne : leur somme divisée par leur nombre. Le nom vient de l'anglais *average*.

## Analogie

La moyenne d'un bulletin : on additionne les notes, on divise par le nombre de notes.

## En pratique

```sql
CREATE TABLE note (eleve TEXT, valeur REAL);
INSERT INTO note VALUES ('Ada', 12), ('Ada', 16), ('Ada', NULL);
SELECT AVG(valeur) FROM note;   -- 14 : le NULL ne compte pas
```

## Pièges courants

- Croire qu'un `NULL` compte comme un zéro : il est simplement ignoré.
- Arrondir chaque valeur avant la moyenne : on arrondit le résultat.

## À retenir

- `AVG` donne la moyenne d'une colonne.
- `AVG` renvoie un nombre à virgule.
