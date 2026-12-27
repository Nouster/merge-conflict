---
mot: VIOLATION
titre: VIOLATION
niveau: 2
voir_aussi: [INTEGRITY, CHECK]
docs:
  - titre: Documentation SQLite – Contraintes UNIQUE et NOT NULL
    url: https://www.sqlite.org/lang_createtable.html
defis:
  - affirmation: "Une violation de contrainte modifie la donnée pour la rendre valide."
    reponse: faux
    explication: "La base refuse la ligne ; elle ne la corrige pas."
    phrase: "Croire que la base corrige la donnée : elle refuse la ligne, elle ne la modifie pas."
  - affirmation: "La requête qui viole une contrainte échoue."
    reponse: vrai
    explication: "L'erreur est renvoyée et la ligne n'est pas écrite."
    phrase: "La requête qui viole une contrainte échoue."
---

## Définition

Une **violation** de contrainte est l'erreur renvoyée quand une règle d'intégrité n'est pas respectée : doublon sur une clé `UNIQUE`, `NULL` dans une colonne `NOT NULL`, valeur refusée par un `CHECK`. La requête échoue et la ligne n'est pas écrite.

## Analogie

Un portique qui sonne : l'objet interdit ne passe pas, et le portique le signale.

## En pratique

```sql
CREATE TABLE client (id INTEGER PRIMARY KEY, email TEXT UNIQUE NOT NULL);
INSERT INTO client VALUES (1, 'ada@example.org');
-- Erreur attendue : UNIQUE constraint failed: client.email
-- INSERT INTO client VALUES (2, 'ada@example.org');
```

## Pièges courants

- Croire que la base corrige la donnée : elle refuse la ligne, elle ne la modifie pas.
- Attraper l'erreur et l'ignorer dans le code : l'utilisateur croit que tout a réussi.

## À retenir

- La requête qui viole une contrainte échoue.
- Le message nomme la contrainte en cause.
