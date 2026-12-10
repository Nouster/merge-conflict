---
mot: RETURNING
titre: RETURNING
niveau: 2
voir_aussi: [INSERT, UPDATE, DELETE]
docs:
  - titre: Documentation SQLite – RETURNING
    url: https://www.sqlite.org/lang_returning.html
defis:
  - affirmation: "`RETURNING` ne marche qu'avec `INSERT`."
    reponse: faux
    explication: "Il marche aussi avec `UPDATE` et `DELETE`."
    phrase: "`RETURNING` marche avec `INSERT`, `UPDATE` et `DELETE`."
  - affirmation: "`INSERT ... RETURNING id` évite une seconde requête pour lire l'identifiant."
    reponse: vrai
    explication: "Un seul aller-retour."
    phrase: "`INSERT ... RETURNING id` évite une seconde requête."
---

## Définition

**`RETURNING`** fait renvoyer les lignes **touchées** par un `INSERT`, `UPDATE` ou `DELETE`, comme un `SELECT`. SQLite l'accepte depuis la version 3.35.

## Analogie

Le reçu qu'on te tend au guichet : il confirme ce qui vient d'être enregistré, numéro compris.

## En pratique

```sql
CREATE TABLE client (id INTEGER PRIMARY KEY, nom TEXT);
INSERT INTO client (nom) VALUES ('Ada') RETURNING id;          -- 1
UPDATE client SET nom = 'Ada L.' WHERE id = 1 RETURNING nom;   -- Ada L.
```

## Pièges courants

- Relire la ligne avec un `SELECT` juste après l'avoir écrite : `RETURNING` le fait en un appel.
- L'utiliser sur une vieille version de SQLite.

## À retenir

- `RETURNING` marche avec `INSERT`, `UPDATE` et `DELETE`.
- `INSERT ... RETURNING id` évite une seconde requête.
