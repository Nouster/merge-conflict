---
mot: LEAD
titre: LEAD
niveau: 2
voir_aussi: []
docs:
- titre: Documentation LEAD
  url: https://www.postgresql.org/docs/current/functions-window.html
defis:
- affirmation: LEAD donne la valeur d'une ligne qui suit dans la fenêtre.
  reponse: vrai
  explication: LEAD regarde vers l'avant.
  phrase: LEAD regarde vers l'avant.
- affirmation: LEAD lit la valeur de la ligne précédente dans l'ordre de la fenêtre.
  reponse: faux
  explication: La ligne suivante n'est alors pas définie.
  phrase: 'Omettre ORDER BY dans OVER : la ligne suivante n''est alors pas définie.'
---

## Définition

Fonction de fenêtre qui **lit une valeur située quelques lignes plus loin**. Elle évite de joindre la table avec elle-même.

## Analogie

Dans une file, jeter un œil à la personne placée après soi.

## En pratique

```sql
CREATE TABLE vente (jour INTEGER, montant INTEGER);
INSERT INTO vente VALUES (1, 10), (2, 30);
SELECT jour,
  LEAD(montant) OVER (ORDER BY jour) AS suivant  -- ligne d'après
FROM vente;
```

## Pièges courants

- Omettre ORDER BY dans OVER : la ligne suivante n'est alors pas définie.
- Oublier la dernière ligne : elle reçoit NULL sans valeur par défaut.

## À retenir

- LEAD regarde vers l'avant.
- LAG regarde vers l'arrière.
