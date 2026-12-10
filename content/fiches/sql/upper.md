---
mot: UPPER
titre: UPPER
niveau: 2
voir_aussi: [TRIM, REPLACE, LIKE]
docs:
  - titre: Documentation SQLite – Fonctions de base
    url: https://www.sqlite.org/lang_corefunc.html#upper
defis:
  - affirmation: "En SQLite, `UPPER('é')` donne « É »."
    reponse: faux
    explication: "Sans extension, SQLite ne change que les lettres sans accent."
    phrase: "Compter sur SQLite pour les accents : sans extension, `UPPER('é')` reste « é »."
  - affirmation: "`LOWER` fait l'inverse de `UPPER`."
    reponse: vrai
    explication: "Elle met tout en minuscules."
    phrase: "`LOWER` fait l'inverse de `UPPER`."
---

## Définition

**`UPPER(texte)`** met un texte en **majuscules** ; **`LOWER`** en minuscules. Elles servent à comparer sans tenir compte de la casse.

## Analogie

Écrire une adresse en capitales sur une enveloppe : plus de doute sur une lettre mal formée.

## En pratique

```sql
CREATE TABLE client (nom TEXT);
INSERT INTO client VALUES ('Dupont'), ('DUPONT'), ('dupont');
SELECT count(*) FROM client WHERE UPPER(nom) = 'DUPONT';   -- 3
```

## Pièges courants

- Compter sur SQLite pour les accents : sans extension, `UPPER('é')` reste « é ».
- Appliquer la fonction sur une colonne indexée : l'index n'est plus utilisé.

## À retenir

- `UPPER` et `LOWER` changent la casse pour comparer.
- `LOWER` fait l'inverse de `UPPER`.
