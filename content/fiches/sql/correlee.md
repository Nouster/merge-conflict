---
mot: CORRELEE
titre: Sous-requête corrélée
niveau: 3
voir_aussi: [SOUSREQUETE, EXISTS, JOINTURE]
docs:
  - titre: Documentation SQLite – Sous-requêtes
    url: https://www.sqlite.org/lang_expr.html#subq
defis:
  - affirmation: "Une sous-requête corrélée s'exécute une seule fois."
    reponse: faux
    explication: "Elle dépend de la ligne courante : elle peut être relancée pour chaque ligne."
    phrase: "Une sous-requête corrélée dépend de la ligne courante."
  - affirmation: "`EXISTS` s'utilise presque toujours avec une sous-requête corrélée."
    reponse: vrai
    explication: "Elle teste chaque ligne."
    phrase: "`EXISTS` s'utilise presque toujours avec une sous-requête corrélée."
---

## Définition

Une **sous-requête corrélée** utilise une **colonne de la requête qui l'entoure**. Elle est évaluée pour **chaque ligne** de la requête principale.

## Analogie

Pour chaque élève, aller vérifier dans le cahier de notes s'il a eu plus que la moyenne de sa propre classe.

## En pratique

```sql
CREATE TABLE eleve (nom TEXT, classe TEXT, note REAL);
INSERT INTO eleve VALUES ('Ada', 'A', 16), ('Alan', 'A', 10), ('Grace', 'B', 14), ('Linus', 'B', 12);
SELECT nom FROM eleve e
WHERE note > (SELECT AVG(note) FROM eleve WHERE classe = e.classe);   -- Ada, Grace
```

## Pièges courants

- Croire qu'elle s'exécute une fois : elle peut être relancée pour chaque ligne.
- Oublier l'alias de la table extérieure : la condition se compare à elle-même.

## À retenir

- Une sous-requête corrélée dépend de la ligne courante.
- `EXISTS` s'utilise presque toujours avec une sous-requête corrélée.
