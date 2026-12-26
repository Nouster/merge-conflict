---
mot: CEIL
titre: CEIL
niveau: 2
voir_aussi: [FLOOR, SIGN]
docs:
  - titre: Documentation PostgreSQL – Fonctions mathématiques
    url: https://www.postgresql.org/docs/current/functions-math.html
defis:
  - affirmation: "`CEIL(-4.2)` vaut -5."
    reponse: faux
    explication: "Le plus petit entier supérieur ou égal à -4.2 est -4."
    phrase: "Confondre avec `ROUND` : `CEIL(4.2)` vaut 5, `ROUND(4.2)` vaut 4."
  - affirmation: "`CEIL(x)` renvoie l'entier supérieur ou égal à `x`."
    reponse: vrai
    explication: "C'est sa définition, y compris pour les nombres négatifs."
    phrase: "`CEIL(x)` renvoie l'entier supérieur ou égal à `x`."
---

## Définition

`CEIL(x)` (ou `CEILING`) renvoie le plus petit entier supérieur ou égal à `x`. Il arrondit toujours vers le haut, même pour un nombre négatif.

## Analogie

Un prix au kilo arrondi à l'euro supérieur : 4,2 € devient 5 €, car on paie toujours l'euro entier suivant.

## En pratique

```text
-- PostgreSQL et MySQL
SELECT CEIL(4.2);     -- 5
SELECT CEIL(-4.2);    -- -4
-- SQLite : disponible seulement si ses fonctions mathématiques sont compilées
```

## Pièges courants

- Confondre avec `ROUND` : `CEIL(4.2)` vaut 5, `ROUND(4.2)` vaut 4.
- Croire que la fonction existe partout : SQLite ne l'a que dans les versions récentes compilées avec les fonctions mathématiques.

## À retenir

- `CEIL(x)` renvoie l'entier supérieur ou égal à `x`.
- Pour les négatifs, `CEIL(-4.2)` vaut -4.
