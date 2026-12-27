---
mot: QUOTE
titre: QUOTE
niveau: 1
voir_aussi: [ECHAPPEMENT, LIKE, CHAR]
docs:
  - titre: Documentation SQLite – Expressions
    url: https://www.sqlite.org/lang_expr.html
defis:
  - affirmation: "Dans une requête, les guillemets doubles entourent toujours une valeur texte."
    reponse: faux
    explication: "Les guillemets doubles entourent un nom de colonne ou de table ; les apostrophes entourent le texte."
    phrase: "Guillemets doubles pour les noms."
  - affirmation: "Une apostrophe dans un texte se double (`''`)."
    reponse: vrai
    explication: "C'est ainsi que SQL échappe l'apostrophe à l'intérieur d'une chaîne."
    phrase: "Doubler l'apostrophe pour l'écrire dans un texte."
---

## Définition

Un **guillemet** (*quote*) est le signe qui entoure un texte ou un nom dans une requête. L'apostrophe `'` entoure une valeur texte ; le guillemet double `"` entoure un nom d'identifiant.

## Analogie

C'est comme une étiquette collée sur un colis : elle précise ce qui est à l'intérieur, un nom ou une valeur, sans faire partie du contenu.

## En pratique

```sql
CREATE TABLE hotel (id INTEGER PRIMARY KEY, nom TEXT);
INSERT INTO hotel (id, nom) VALUES (1, 'L''Étoile');

SELECT nom
FROM hotel
WHERE nom = 'L''Étoile';
```

## Pièges courants

- Écrire `WHERE nom = "Ada"` : SQLite peut lire `"Ada"` comme un nom de colonne. On écrit `'Ada'`.
- Oublier de doubler l'apostrophe dans un texte comme `l'hôtel`.

## À retenir

- Apostrophes pour les valeurs texte.
- Guillemets doubles pour les noms.
- Doubler l'apostrophe pour l'écrire dans un texte.
