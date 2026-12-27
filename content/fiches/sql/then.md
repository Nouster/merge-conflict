---
mot: THEN
titre: THEN
niveau: 2
voir_aussi: [CASE, ELSE, WHERE]
docs:
  - titre: Documentation PostgreSQL – Expressions conditionnelles
    url: https://www.postgresql.org/docs/current/functions-conditional.html
defis:
  - affirmation: "`THEN` est facultatif dans un `CASE`."
    reponse: faux
    explication: "Sans `THEN`, la syntaxe de la branche est invalide."
    phrase: "Il introduit la valeur renvoyée quand la condition est vraie."
  - affirmation: "Dans un `CASE`, les valeurs après `THEN` peuvent être des textes."
    reponse: vrai
    explication: "Ici, les résultats sont des textes, comme « admis » ou « refusé »."
    phrase: "Chaque branche doit renvoyer un type compatible."
---

## Définition

**`THEN`** introduit la valeur renvoyée par une branche de `CASE`, quand la condition qui le précède est vraie. Toutes les branches doivent renvoyer un type compatible.

## Analogie

C'est la suite d'une consigne : « si la note est suffisante, alors admis ». Le `THEN` donne ce qu'on fait dans ce cas.

## En pratique

```sql
CREATE TABLE note (eleve TEXT, points INTEGER);
INSERT INTO note VALUES ('Ada', 17), ('Alan', 9);

SELECT eleve,
  CASE WHEN points >= 10 THEN 'admis'
       ELSE 'refusé'
  END AS resultat
FROM note;
```

## Pièges courants

- Mélanger des types incompatibles dans les branches : la base refuse la requête.
- Oublier `END` après le dernier `ELSE`.

## À retenir

- `THEN` = résultat d'une branche.
- Chaque branche doit renvoyer un type compatible.
- `ELSE` donne la branche par défaut.
- Il introduit la valeur renvoyée quand la condition est vraie.
