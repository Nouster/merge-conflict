---
mot: LOWER
titre: LOWER
niveau: 2
voir_aussi: [UPPER, SUBSTR]
docs:
  - titre: Documentation PostgreSQL – fonctions de chaîne
    url: https://www.postgresql.org/docs/current/functions-string.html
defis:
  - affirmation: "`LOWER` met un texte en majuscules."
    reponse: faux
    explication: "LOWER passe en minuscules ; c'est UPPER qui passe en majuscules."
    phrase: "met un texte en minuscules, pour qu'une comparaison"
  - affirmation: "Pour une recherche sans casse, on compare `LOWER(colonne)` à une valeur en minuscules."
    reponse: vrai
    explication: "Les deux côtés sont alors dans la même casse."
    phrase: "Pour une recherche sans casse, comparer `LOWER(colonne)` à une valeur en minuscules."
---

## Définition

**`LOWER`** met un texte en minuscules, pour qu'une comparaison ne dépende pas de la casse. `LOWER(nom) = 'ada'` trouve « Ada », « ADA » et « ada ».

## Analogie

Ranger un dossier sans tenir compte des majuscules écrites sur l'étiquette.

## En pratique

```sql
CREATE TABLE client (nom TEXT);
INSERT INTO client VALUES ('Ada'), ('ADA'), ('Alan');

SELECT nom
FROM client
WHERE LOWER(nom) = 'ada';
```

## Pièges courants

- Croire que `LOWER` gère tous les accents : en SQLite, il ne traite que l'ASCII sans extension ICU.
- Envelopper une colonne dans `LOWER` dans un `WHERE` : l'index classique sur cette colonne ne sert plus.

## À retenir

- Pour une recherche sans casse, comparer `LOWER(colonne)` à une valeur en minuscules.
- `UPPER` fait l'inverse.
- Une fonction sur la colonne peut empêcher l'usage d'un index.
