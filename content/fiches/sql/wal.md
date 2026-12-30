---
mot: WAL
titre: WAL
niveau: 3
voir_aussi: [SELECT]
docs:
  - titre: Documentation SQLite – Write-Ahead Logging
    url: https://www.sqlite.org/wal.html
defis:
  - affirmation: "En mode WAL, les lecteurs sont bloqués pendant qu'on écrit."
    reponse: faux
    explication: "Ils continuent de lire l'ancienne version pendant l'écriture."
    phrase: "En mode WAL, les lecteurs ne sont pas bloqués par un écrivain."
  - affirmation: "Le mode WAL crée deux fichiers à côté de la base : `-wal` et `-shm`."
    reponse: vrai
    explication: "Il faut les copier avec la base."
    phrase: "Copier seulement le fichier `.db` d'une base en mode WAL : les derniers changements sont dans le fichier `-wal`."
---

## Définition

Le **WAL** (*write-ahead log*) est un journal où chaque changement est écrit **avant** les fichiers de données. PostgreSQL s'en sert après un crash et pour la réplication. SQLite en propose un mode : les **lecteurs continuent** pendant qu'un écrivain travaille.

## Analogie

Un brouillon posé à côté du cahier : on écrit dessus, les autres lisent le cahier, et on recopie plus tard.

## En pratique

```sql
PRAGMA journal_mode = WAL;   -- sur une base en fichier ; en mémoire, le mode reste « memory »
PRAGMA journal_mode;
```

## Pièges courants

- Copier seulement le fichier `.db` d'une base en mode WAL : les derniers changements sont dans le fichier `-wal`.
- L'activer sur un partage réseau : WAL demande que tout tourne sur la même machine.

## À retenir

- En mode WAL, les lecteurs ne sont pas bloqués par un écrivain.
- Il y a toujours un seul écrivain à la fois.
