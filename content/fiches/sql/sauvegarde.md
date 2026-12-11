---
mot: SAUVEGARDE
titre: Sauvegarde
niveau: 3
voir_aussi: [DUMP, VACUUM, REPLICA]
docs:
  - titre: Documentation SQLite – API de sauvegarde
    url: https://www.sqlite.org/backup.html
defis:
  - affirmation: "Une réplique suffit comme sauvegarde."
    reponse: faux
    explication: "Une erreur (`DELETE` raté) y est recopiée aussitôt."
    phrase: "Compter sur une réplique : une erreur y est recopiée."
  - affirmation: "Une sauvegarde n'est fiable que si on a déjà testé sa restauration."
    reponse: vrai
    explication: "Sinon, ce n'est qu'un espoir."
    phrase: "Une sauvegarde n'est fiable que si on a testé sa restauration."
---

## Définition

Une **sauvegarde** est une **copie** de la base mise à l'abri, ailleurs que sur le serveur, pour **restaurer** après une panne, une erreur ou une attaque. Elle se fait régulièrement et se **teste**.

## Analogie

La photocopie de ses papiers d'identité rangée chez un proche.

## En pratique

```sql
CREATE TABLE client (id INTEGER PRIMARY KEY, nom TEXT);
INSERT INTO client (nom) VALUES ('Ada');
-- Sur une vraie base en fichier : VACUUM INTO '/sauvegardes/boutique-2026-12-10.db';
SELECT count(*) FROM client;
```

## Pièges courants

- Compter sur une réplique : une erreur y est recopiée.
- Copier le fichier SQLite pendant une écriture : la copie peut être abîmée.

## À retenir

- Une sauvegarde n'est fiable que si on a testé sa restauration.
- Une sauvegarde se range ailleurs que sur le serveur de la base.
