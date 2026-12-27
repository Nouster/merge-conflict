---
mot: MODEL
titre: MODEL
niveau: 2
voir_aussi: [MERISE, RELATION]
docs:
  - titre: Documentation PostgreSQL – Définition des données
    url: https://www.postgresql.org/docs/current/ddl.html
defis:
  - affirmation: "Un modèle de données est une copie des données réelles."
    reponse: faux
    explication: "C'est une représentation des données et de leurs liens, sans les valeurs."
    phrase: "La représentation des données et de leurs liens."
  - affirmation: "Un modèle décrit les entités et leurs relations avant de créer les tables."
    reponse: vrai
    explication: "On dessine le modèle, puis on le traduit en tables."
    phrase: "On dessine le modèle, puis on le traduit en tables."
---

## Définition

Un **modèle de données** (*model*) est la représentation des données et de leurs liens : les entités, leurs attributs et leurs relations. On le conçoit avant de créer les tables, puis on le traduit en tables et en clés.

## Analogie

C'est le plan d'un bâtiment : il montre les pièces et les couloirs, sans être le bâtiment. L'analogie s'arrête là : un modèle se fait aussi pour les données, pas seulement pour l'espace.

## En pratique

```text
Client   1 ----- N   Commande
  id                   id
  nom                  client_id  (clé étrangère vers Client)

-- Traduction : une table Client, une table Commande,
-- et une clé étrangère client_id dans Commande.
```

## Pièges courants

- Croire qu'un modèle contient les lignes : il décrit seulement la structure.
- Passer directement aux tables sans réfléchir aux relations : les erreurs coûtent cher.

## À retenir

- Modèle = entités et relations.
- On le dessine avant les tables.
- La méthode Merise en est une façon de faire.
- La représentation des données et de leurs liens.
- On dessine le modèle, puis on le traduit en tables.
