---
mot: ASC
titre: ASC
niveau: 2
voir_aussi: [ORDER, DESC]
docs:
  - titre: Documentation PostgreSQL – ORDER BY
    url: https://www.postgresql.org/docs/current/queries-order.html
defis:
  - affirmation: "`ASC` trie du plus grand au plus petit."
    reponse: faux
    explication: "ASC trie du plus petit au plus grand ; c'est DESC qui inverse le sens."
    phrase: "Confondre `ASC` et `DESC` : `ASC` trie du plus petit au plus grand, `DESC` fait l'inverse."
  - affirmation: "`ORDER BY colonne` et `ORDER BY colonne ASC` donnent le même tri."
    reponse: vrai
    explication: "ASC est le sens par défaut, donc l'écrire ne change rien."
    phrase: "`ORDER BY colonne` est équivalent à `ORDER BY colonne ASC`."
---

## Définition

**`ASC`** indique un tri croissant dans `ORDER BY` : du plus petit au plus grand, ou de A à Z pour du texte. C'est le sens par défaut, si bien que `ORDER BY annee` et `ORDER BY annee ASC` donnent le même résultat.

## Analogie

Ranger des livres du numéro 1 au numéro 100 : on commence par le plus petit et on monte.

## En pratique

```sql
CREATE TABLE livre (titre TEXT, annee INTEGER);
INSERT INTO livre VALUES ('Dune', 1965), ('Emma', 1815), ('Ubik', 1969);

SELECT titre, annee
FROM livre
ORDER BY annee ASC;
```

## Pièges courants

- Confondre `ASC` et `DESC` : `ASC` trie du plus petit au plus grand, `DESC` fait l'inverse.
- Compter sur l'ordre des lignes sans `ORDER BY` : sans tri explicite, l'ordre n'est pas garanti.

## À retenir

- `ORDER BY colonne` est équivalent à `ORDER BY colonne ASC`.
- `ASC` monte, `DESC` descend.
- Écrire `ASC` explicitement rend la requête plus lisible.
