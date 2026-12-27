---
mot: MASTER
titre: MASTER
niveau: 3
voir_aussi: ["REPLICATION", "NODE", "PROMOTE"]
docs:
  - titre: "Documentation MySQL – CHANGE REPLICATION SOURCE TO"
    url: https://dev.mysql.com/doc/refman/8.0/en/change-replication-source-to.html
defis:
  - affirmation: "La syntaxe `CHANGE MASTER TO` est la forme recommandée dans MySQL 8.0 récent."
    reponse: faux
    explication: "Cette forme est dépréciée depuis MySQL 8.0.23."
    phrase: "Cette forme est dépréciée depuis MySQL 8.0.23."
  - affirmation: "`CHANGE MASTER TO` est une instruction propre à MySQL, pas à PostgreSQL."
    reponse: vrai
    explication: "PostgreSQL configure la réplication autrement (fichiers de configuration)."
    phrase: "Elle est propre à MySQL."
---

## Définition

`CHANGE MASTER TO` est l'**ancienne syntaxe MySQL** qui indique à un réplica qui est sa source (le « master »). Elle est remplacée depuis MySQL 8.0.23 par `CHANGE REPLICATION SOURCE TO`.

## Analogie

Le numéro de téléphone du chef d'équipe noté sur une fiche : on le change pour le nouveau chef, pas l'intitulé du poste.

## En pratique

```text
-- MySQL 8.0 : ancienne syntaxe
CHANGE MASTER TO MASTER_HOST='db1';
-- MySQL 8.0.23 et plus récent :
CHANGE REPLICATION SOURCE TO SOURCE_HOST='db1';
```

## Pièges courants

- Garder l'ancienne syntaxe dans un script récent : elle est dépréciée et sera retirée.
- Croire que cette commande lance la copie : il faut ensuite démarrer la réplication.

## À retenir

- Cette forme est dépréciée depuis MySQL 8.0.23.
- Elle est propre à MySQL.
- `CHANGE MASTER TO` = ancienne syntaxe MySQL.
- Forme récente : `CHANGE REPLICATION SOURCE TO`.
