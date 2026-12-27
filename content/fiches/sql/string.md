---
mot: STRING
titre: STRING
niveau: 1
voir_aussi: ["LIKE", "LENGTH", "CONCATENATION"]
docs:
  - titre: "Documentation PostgreSQL – Fonctions de chaîne"
    url: https://www.postgresql.org/docs/current/functions-string.html
defis:
  - affirmation: "En SQL, une chaîne s’écrit entre apostrophes simples."
    reponse: vrai
    explication: "Les guillemets doubles désignent des noms."
    phrase: "Chaîne = entre apostrophes simples."
  - affirmation: "En SQL standard, les guillemets doubles délimitent les chaînes."
    reponse: faux
    explication: "Ils désignent des noms ; les chaînes prennent des apostrophes."
    phrase: "Oublier de doubler l’apostrophe dans `O''Brien` : la requête casse."
---

## Définition

Une **chaîne de caractères** (en anglais *string*) est un texte. En SQL, on l’écrit entre apostrophes simples ; une apostrophe dans le texte se double.

## Analogie

Une étiquette collée sur un colis : le texte est écrit entre les bords, avec son contenu exact.

## En pratique

```sql
CREATE TABLE client (id INTEGER PRIMARY KEY, nom TEXT);
INSERT INTO client VALUES (1, 'Ada'), (2, 'O''Brien');

SELECT nom, LENGTH(nom) FROM client WHERE nom LIKE 'A%';
```

## Pièges courants

- Oublier de doubler l’apostrophe dans `O''Brien` : la requête casse.
- Croire que la comparaison ignore la casse : elle dépend de la base et de son collation.

## À retenir

- Chaîne = entre apostrophes simples.
- Doubler l’apostrophe interne.
- La casse dépend de la base.
