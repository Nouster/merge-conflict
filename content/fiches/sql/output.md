---
mot: OUTPUT
titre: OUTPUT
niveau: 1
voir_aussi: [RESULT, RETURNING, SELECT]
docs:
  - titre: Documentation SQLite – RETURNING
    url: https://www.sqlite.org/lang_returning.html
defis:
  - affirmation: "`INSERT ... RETURNING` fonctionne aussi dans MySQL."
    reponse: faux
    explication: "MySQL ne connaît pas RETURNING : il faut relire la table après l'insertion."
    phrase: "Croire que `RETURNING` existe partout : MySQL ne le propose pas."
  - affirmation: "La sortie d'un `SELECT` est un tableau de lignes."
    reponse: vrai
    explication: "Chaque ligne du résultat contient les colonnes demandées."
    phrase: "Un `SELECT` renvoie toujours un tableau de lignes."
---

## Définition

**La sortie** (*output*) est ce qu'une requête renvoie. Un `SELECT` renvoie un jeu de lignes ; `RETURNING` permet aussi de récupérer les lignes touchées par un `INSERT`, un `UPDATE` ou un `DELETE`.

## Analogie

C'est le ticket de caisse : il dit ce qui a été acheté, sans repasser par le rayon.

## En pratique

```sql
CREATE TABLE client (id INTEGER PRIMARY KEY, nom TEXT NOT NULL);

INSERT INTO client (nom) VALUES ('Ada') RETURNING id, nom;
```

## Pièges courants

- Croire que `RETURNING` existe partout : MySQL ne le propose pas.
- Traiter la sortie d'un `SELECT` comme figée : elle reflète les données au moment de la requête.

## À retenir

- La sortie est ce qu'une requête renvoie.
- `RETURNING` renvoie les lignes insérées ou modifiées (SQLite, PostgreSQL).
- Un `SELECT` renvoie toujours un tableau de lignes.
