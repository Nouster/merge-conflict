---
mot: XMIN
titre: xmin
niveau: 3
voir_aussi: []
docs:
- titre: Documentation xmin
  url: https://www.postgresql.org/docs/current/ddl-system-columns.html
defis:
- affirmation: Une mise à jour crée une version de ligne avec un nouveau xmin.
  reponse: vrai
  explication: Elle change avec chaque nouvelle version.
  phrase: Elle change avec chaque nouvelle version.
- affirmation: La colonne xmin donne la date et l'heure de création de la ligne.
  reponse: faux
  explication: C'est un identifiant de transaction.
  phrase: 'Croire qu''elle est un horodatage : c''est un identifiant de transaction.'
---

## Définition

Colonne système de PostgreSQL qui **retient la transaction ayant créé la version de la ligne**. Elle sert à décider quelles versions sont visibles.

## Analogie

Le tampon daté apposé sur chaque exemplaire d'un document.

## En pratique

```text
-- PostgreSQL
SELECT xmin, titre FROM doc WHERE id = 1;
UPDATE doc SET titre = 'b' WHERE id = 1;
SELECT xmin, titre FROM doc WHERE id = 1;  -- xmin a changé
```

## Pièges courants

- Croire qu'elle est un horodatage : c'est un identifiant de transaction.
- L'employer comme clé durable : elle change à chaque mise à jour.

## À retenir

- Elle change avec chaque nouvelle version.
- Elle participe au MVCC.
