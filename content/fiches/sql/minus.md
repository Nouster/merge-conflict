---
mot: MINUS
titre: MINUS
niveau: 2
voir_aussi: [EXCEPT, UNION, INTERSECT]
docs:
  - titre: Documentation SQLite – SELECT (EXCEPT)
    url: https://www.sqlite.org/lang_select.html
defis:
  - affirmation: "`MINUS` fonctionne dans PostgreSQL et SQLite."
    reponse: faux
    explication: "Ces deux bases utilisent `EXCEPT`."
    phrase: "Écrire `MINUS` dans PostgreSQL ou SQLite : erreur, il faut `EXCEPT`."
  - affirmation: "Les deux résultats doivent avoir le même nombre de colonnes."
    reponse: vrai
    explication: "Sinon, la comparaison des lignes n'a pas de sens."
    phrase: "Les deux résultats doivent avoir le même nombre de colonnes."
---

## Définition

En Oracle, **`MINUS`** retire d'un premier résultat les lignes présentes dans un second. C'est l'équivalent de **`EXCEPT`**, la forme standard que suivent PostgreSQL et SQLite.

## Analogie

Une liste d'inscrits 2025 dont on enlève ceux qui se sont réinscrits en 2026 : il reste les absents.

## En pratique

```sql
CREATE TABLE inscrit_2025 (nom TEXT);
CREATE TABLE inscrit_2026 (nom TEXT);
INSERT INTO inscrit_2025 VALUES ('Ada'), ('Alan');
INSERT INTO inscrit_2026 VALUES ('Ada'), ('Grace');

SELECT nom FROM inscrit_2025
EXCEPT
SELECT nom FROM inscrit_2026;  -- Alan
```

## Pièges courants

- Écrire `MINUS` dans PostgreSQL ou SQLite : erreur, il faut `EXCEPT`.
- Oublier que `EXCEPT` supprime les doublons : le résultat ne contient que des lignes distinctes.

## À retenir

- `MINUS` (Oracle) = `EXCEPT` (standard).
- Les deux résultats doivent avoir le même nombre de colonnes.
