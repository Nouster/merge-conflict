---
mot: JOURNAL
titre: Journal de transactions
niveau: 3
voir_aussi: [WAL, DURABILITE, ATOMICITE]
docs:
  - titre: Documentation SQLite – Commit atomique
    url: https://www.sqlite.org/atomiccommit.html
defis:
  - affirmation: "Le journal ne sert qu'à afficher l'historique aux utilisateurs."
    reponse: faux
    explication: "Il sert à défaire ou refaire les écritures après une panne."
    phrase: "Le journal sert à défaire ou refaire les écritures après une panne."
  - affirmation: "Le journal est écrit sur disque avant les données elles-mêmes."
    reponse: vrai
    explication: "C'est ce qui permet de reprendre après une panne."
    phrase: "Le journal est écrit sur disque avant les données."
---

## Définition

Le **journal** de transactions est un fichier où la base note ses écritures **avant** de les appliquer. Au redémarrage après une panne, elle le relit pour **défaire** ou **refaire** ce qui était en cours.

## Analogie

La boîte noire d'un avion : elle permet de comprendre et de reconstruire ce qui s'est passé.

## En pratique

```sql
PRAGMA journal_mode;            -- delete, wal, memory…
PRAGMA journal_mode = DELETE;   -- le journal par défaut de SQLite
```

## Pièges courants

- Supprimer le fichier journal d'une base qui a planté : on perd la possibilité de la réparer.
- Le confondre avec les journaux d'application (les logs).

## À retenir

- Le journal sert à défaire ou refaire les écritures après une panne.
- Le journal est écrit sur disque avant les données.
