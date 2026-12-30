---
mot: AVERAGE
titre: AVERAGE (moyenne, AVG)
niveau: 3
voir_aussi: [SUM, COUNT, VARIANCE]
docs:
  - titre: Documentation PostgreSQL – Fonctions d'agrégat
    url: https://www.postgresql.org/docs/current/functions-aggregate.html
defis:
  - affirmation: "AVG compte les NULL comme des zéros."
    reponse: faux
    explication: "AVG ignore les NULL : la moyenne ne porte que sur les valeurs présentes."
    phrase: "Un NULL n'est pas compté comme zéro : avec des NULL, `AVG(montant)` ne vaut pas `SUM(montant) / COUNT(*)`."
  - affirmation: "La moyenne de moyennes de groupes n'est pas toujours la moyenne globale."
    reponse: vrai
    explication: "Chaque groupe pèse le même poids, quel que soit son nombre de lignes."
    phrase: "La moyenne de moyennes de groupes n'est pas la moyenne globale, sauf si les groupes ont le même nombre de lignes."
---

## Définition

**`AVG`** (AVERAGE en anglais) calcule la moyenne d'une colonne sur un ensemble de lignes. Elle ignore les valeurs NULL, et renvoie NULL si aucune valeur n'est présente.

## Analogie

La moyenne d'une classe : une copie absente ne compte pas comme un zéro, elle n'entre tout simplement pas dans le calcul. L'analogie tient tant qu'on ne cherche pas la moyenne pondérée.

## En pratique

```sql
CREATE TABLE achat (id INTEGER PRIMARY KEY, montant REAL);
INSERT INTO achat (montant) VALUES (10), (20), (NULL);

SELECT AVG(montant) AS moyenne FROM achat; -- 15.0 : la ligne NULL est ignorée
```

## Pièges courants

- Un NULL n'est pas compté comme zéro : avec des NULL, `AVG(montant)` ne vaut pas `SUM(montant) / COUNT(*)`.
- La moyenne de moyennes de groupes n'est pas la moyenne globale, sauf si les groupes ont le même nombre de lignes.

## À retenir

- `AVG(colonne)` calcule la moyenne en ignorant les NULL.
- Pour une moyenne exacte sur plusieurs groupes, calculer sur les lignes, pas sur les moyennes.
- Vérifier s'il reste des NULL avant de lire le résultat.
