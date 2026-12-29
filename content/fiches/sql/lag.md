---
mot: LAG
titre: LAG
niveau: 1
voir_aussi: []
docs:
- titre: www.postgresql.org
  url: https://www.postgresql.org/docs/current/functions-window.html
defis:
- affirmation: Ligne précédente.
  reponse: vrai
  explication: LAG lit la valeur d'une ligne précédente dans la fenêtre, sans auto-jointure..
  phrase: Ligne précédente.
- affirmation: 'Bonne idée : oublier ORDER BY dans OVER.'
  reponse: faux
  explication: La ligne précédente n'a pas de sens.
  phrase: 'Oublier ORDER BY dans OVER : la ligne précédente n''a pas de sens.'
---

## Définition

`LAG` lit la valeur d'une **ligne précédente** dans la fenêtre, sans auto-jointure.

## Analogie

Regarder la personne juste devant dans la file.

## En pratique

```sql
CREATE TABLE ventes (mois INTEGER, total INTEGER);
SELECT mois, total - LAG(total) OVER (ORDER BY mois) AS ecart -- ligne précédente
FROM ventes;
```

## Pièges courants

- Oublier ORDER BY dans OVER : la ligne précédente n'a pas de sens.
- Ignorer la première ligne : le résultat y vaut NULL.

## À retenir

- Ligne précédente.
- `LEAD` pour la suivante.
