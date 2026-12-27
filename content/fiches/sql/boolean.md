---
mot: BOOLEAN
titre: BOOLEAN
niveau: 1
voir_aussi: ["NULL", CHECK, DEFAULT]
docs:
  - titre: Documentation SQLite – Types de données
    url: https://www.sqlite.org/datatype3.html
defis:
  - affirmation: "Un `BOOLEAN` peut contenir `NULL`, qui signifie que l'état est inconnu."
    reponse: vrai
    explication: "Sauf contrainte NOT NULL, une colonne booléenne accepte NULL."
    phrase: "Ajouter `NOT NULL` pour interdire l'état inconnu."
  - affirmation: "Dans SQLite, `TRUE` est stocké sous la forme du texte `'vrai'`."
    reponse: faux
    explication: "SQLite le stocke comme l'entier 1 ; FALSE vaut 0."
    phrase: "Dans SQLite, il est stocké comme 1 ou 0."
---

## Définition

**`BOOLEAN`** est un type qui ne contient que deux valeurs : vrai ou faux. Il sert à noter un état, comme « commande payée » ou « compte actif ».

## Analogie

C'est un interrupteur : il est allumé ou éteint. Un troisième état « inconnu » existe avec `NULL`, comme un interrupteur dont on ne sait pas s'il est branché.

## En pratique

```sql
CREATE TABLE commande (id INTEGER PRIMARY KEY, payee BOOLEAN NOT NULL DEFAULT FALSE);
INSERT INTO commande (id, payee) VALUES (1, TRUE), (2, FALSE);

SELECT id
FROM commande
WHERE payee = TRUE;
```

## Pièges courants

- Croire que SQLite refuse les autres valeurs : il n'a pas de vrai type booléen et accepte un entier quelconque.
- Écrire `'oui'` ou `'vrai'` entre apostrophes : c'est un texte, pas une valeur logique.

## À retenir

- `BOOLEAN` vaut vrai, faux, ou `NULL`.
- Dans SQLite, il est stocké comme 1 ou 0.
- Ajouter `NOT NULL` pour interdire l'état inconnu.
