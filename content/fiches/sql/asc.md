---
mot: ASC
titre: ASC
niveau: 1
voir_aussi: [DESC, LIMIT, SELECT]
docs:
  - titre: Documentation SQLite – SELECT (ORDER BY)
    url: https://www.sqlite.org/lang_select.html#orderby
defis:
  - affirmation: "Sans `ASC` ni `DESC`, l'ordre du tri est au hasard."
    reponse: faux
    explication: "Le tri est croissant par défaut."
    phrase: "Le tri est croissant par défaut."
  - affirmation: "`ORDER BY ville ASC, nom ASC` trie par ville, puis par nom dans chaque ville."
    reponse: vrai
    explication: "Chaque colonne a son sens."
    phrase: "Chaque colonne de l'`ORDER BY` a son propre sens."
---

## Définition

**`ASC`** demande un tri **croissant** : du plus petit au plus grand, de A à Z, du plus ancien au plus récent. C'est le sens par défaut.

## Analogie

Ranger des livres par ordre alphabétique d'auteur, de A à Z.

## En pratique

```sql
CREATE TABLE client (nom TEXT, ville TEXT);
INSERT INTO client VALUES ('Grace', 'Paris'), ('Ada', 'Lyon'), ('Alan', 'Paris');
SELECT nom, ville FROM client ORDER BY ville ASC, nom ASC;
-- Ada Lyon / Alan Paris / Grace Paris
```

## Pièges courants

- Oublier que, sans `ORDER BY`, l'ordre des lignes n'est jamais garanti.
- Trier des nombres rangés en texte : `'10'` arrive avant `'9'`.

## À retenir

- Le tri est croissant par défaut.
- Chaque colonne de l'`ORDER BY` a son propre sens.
