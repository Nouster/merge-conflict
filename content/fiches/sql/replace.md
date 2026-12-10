---
mot: REPLACE
titre: REPLACE
niveau: 2
voir_aussi: [TRIM, SUBSTR, UPDATE]
docs:
  - titre: Documentation SQLite – Fonctions de base
    url: https://www.sqlite.org/lang_corefunc.html#replace
defis:
  - affirmation: "`REPLACE(x, 'a', 'b')` ne remplace que la première occurrence."
    reponse: faux
    explication: "Elle les remplace toutes."
    phrase: "`REPLACE` remplace toutes les occurrences."
  - affirmation: "`REPLACE` respecte la casse : 'a' ne touche pas 'A'."
    reponse: vrai
    explication: "Il faut parfois passer par `lower()`."
    phrase: "`REPLACE` respecte la casse."
---

## Définition

**`REPLACE(texte, cherché, remplaçant)`** remplace **chaque** occurrence d'un morceau de texte par un autre.

## Analogie

Le « remplacer tout » d'un traitement de texte.

## En pratique

```sql
SELECT REPLACE('06 12 34 56 78', ' ', '');   -- 0612345678
CREATE TABLE client (tel TEXT);
INSERT INTO client VALUES ('06.12.34.56.78');
UPDATE client SET tel = REPLACE(tel, '.', '');
SELECT tel FROM client;
```

## Pièges courants

- Confondre la fonction et l'instruction `REPLACE INTO` de SQLite, qui remplace une ligne entière.
- Remplacer un morceau trop court : `REPLACE(x, 'a', '')` touche tous les « a ».

## À retenir

- `REPLACE` remplace toutes les occurrences.
- `REPLACE` respecte la casse.
