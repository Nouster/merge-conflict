---
mot: AUTOJOINTURE
titre: Auto-jointure
niveau: 2
voir_aussi: [ALIAS, JOINTURE, LEFT]
docs:
  - titre: Documentation SQLite – SELECT (jointures)
    url: https://www.sqlite.org/lang_select.html
defis:
  - affirmation: "Une table ne peut pas être jointe à elle-même."
    reponse: faux
    explication: "Elle peut, avec deux alias différents."
    phrase: "Une auto-jointure demande deux alias."
  - affirmation: "Une auto-jointure sert à lire une hiérarchie : employé et chef."
    reponse: vrai
    explication: "Le chef est un employé de la même table."
    phrase: "Une auto-jointure sert à lire une hiérarchie."
---

## Définition

Une **auto-jointure** joint une table **à elle-même**. On lui donne **deux alias** pour distinguer les deux rôles, comme l'employé et son chef.

## Analogie

Un arbre généalogique tenu sur une seule liste : pour trouver la mère de quelqu'un, on cherche dans la même liste.

## En pratique

```sql
CREATE TABLE employe (id INTEGER PRIMARY KEY, nom TEXT, chef_id INTEGER);
INSERT INTO employe VALUES (1, 'Grace', NULL), (2, 'Ada', 1), (3, 'Alan', 1);
SELECT e.nom AS employe, c.nom AS chef
FROM employe e LEFT JOIN employe c ON e.chef_id = c.id;   -- Grace a NULL pour chef
```

## Pièges courants

- Oublier les alias : la base ne sait plus de quelle copie on parle.
- Prendre `INNER JOIN` : la personne sans chef disparaît du résultat.

## À retenir

- Une auto-jointure demande deux alias.
- Une auto-jointure sert à lire une hiérarchie.
