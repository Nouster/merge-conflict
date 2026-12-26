---
mot: CHAR
titre: CHAR
niveau: 1
voir_aussi: [VARCHAR, TYPE, "NULL"]
docs:
  - titre: Documentation PostgreSQL – types caractère
    url: https://www.postgresql.org/docs/current/datatype-character.html
defis:
  - affirmation: "CHAR(10) réserve toujours 10 caractères dans SQLite."
    reponse: faux
    explication: "SQLite stocke le texte tel quel et n'impose pas la longueur."
    phrase: "Dans SQLite, CHAR(10) n'impose pas la longueur."
  - affirmation: "En PostgreSQL, CHAR(5) complète les valeurs courtes par des espaces."
    reponse: vrai
    explication: "C'est le comportement d'un type à longueur fixe."
    phrase: "Dans PostgreSQL, CHAR(5) complète les valeurs courtes par des espaces."
---

## Définition

**`CHAR(n)`** est un type de texte à longueur fixe. Il sert aux codes dont la taille ne varie pas, comme un code pays sur deux lettres.

## Analogie

Une case de formulaire imprimée pour deux lettres : on écrit « FR », on ne peut pas en écrire trois, et une case à moitié vide reste une case.

## En pratique

```sql
CREATE TABLE pays (code CHAR(2) PRIMARY KEY, nom TEXT);
INSERT INTO pays (code, nom) VALUES ('FR', 'France'), ('DE', 'Allemagne');
SELECT code, nom FROM pays ORDER BY code;
```

## Pièges courants

- Croire que `CHAR(n)` limite la longueur dans toutes les bases : SQLite ne l'impose pas, PostgreSQL refuse un texte trop long.
- Utiliser `CHAR` pour des textes de longueur variable : `VARCHAR` ou `TEXT` conviennent mieux.

## À retenir

- Dans SQLite, CHAR(10) n'impose pas la longueur.
- Dans PostgreSQL, CHAR(5) complète les valeurs courtes par des espaces.
- CHAR(n) indique une longueur fixe, dont le respect dépend de la base.
