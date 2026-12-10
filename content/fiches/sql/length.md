---
mot: LENGTH
titre: LENGTH
niveau: 2
voir_aussi: [SUBSTR, TRIM, "NULL"]
docs:
  - titre: Documentation SQLite – Fonctions de base
    url: https://www.sqlite.org/lang_corefunc.html#length
defis:
  - affirmation: "`LENGTH(NULL)` renvoie 0."
    reponse: faux
    explication: "Elle renvoie `NULL`."
    phrase: "Attendre 0 sur une valeur absente : `LENGTH(NULL)` vaut `NULL`."
  - affirmation: "`LENGTH('été')` compte 3 caractères, pas des octets."
    reponse: vrai
    explication: "Sur du texte, elle compte les caractères."
    phrase: "`LENGTH` compte les caractères d'un texte."
---

## Définition

**`LENGTH(texte)`** renvoie le **nombre de caractères** d'un texte.

## Analogie

Compter les lettres d'un mot au Scrabble.

## En pratique

```sql
SELECT LENGTH('Ada');      -- 3
SELECT LENGTH('été');      -- 3
SELECT LENGTH(NULL);       -- NULL
CREATE TABLE client (cp TEXT);
INSERT INTO client VALUES ('69001'), ('6900');
SELECT cp FROM client WHERE LENGTH(cp) <> 5;   -- code postal invalide
```

## Pièges courants

- Attendre 0 sur une valeur absente : `LENGTH(NULL)` vaut `NULL`.
- Oublier les espaces invisibles, comptés eux aussi.

## À retenir

- `LENGTH` compte les caractères d'un texte.
- `LENGTH(NULL)` vaut `NULL`.
