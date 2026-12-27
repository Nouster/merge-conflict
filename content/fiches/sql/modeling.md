---
mot: MODELING
titre: MODELING
niveau: 2
voir_aussi: [MCD, NORMALISATION]
docs:
  - titre: Documentation PostgreSQL – Définition des données
    url: https://www.postgresql.org/docs/current/ddl.html
defis:
  - affirmation: "Le modèle conceptuel se choisit après avoir créé les tables."
    reponse: faux
    explication: "On modélise d'abord : les tables en découlent."
    phrase: "Passer directement aux tables sans réfléchir aux liens : on découvre les doublons en production."
  - affirmation: "Modéliser avant de créer les tables."
    reponse: vrai
    explication: "Le modèle décrit les données et leurs liens avant leur mise en tables."
    phrase: "Modéliser avant de créer les tables."
---

## Définition

La **modélisation** décrit les données et leurs liens (entités, attributs, relations) avant de créer la moindre table. Le résultat, souvent un modèle conceptuel dessiné (MCD), se traduit ensuite en tables et en clés.

## Analogie

Un plan de métro : on dessine les stations et les lignes avant de creuser les tunnels.

## En pratique

```text
Client (id, nom) 1 ──── N Commande (id, client_id, total)
Un client a plusieurs commandes ; une commande appartient à un seul client.
```

## Pièges courants

- Passer directement aux tables sans réfléchir aux liens : on découvre les doublons en production.
- Confondre entité et table : le modèle est conceptuel, la table est un choix de réalisation.

## À retenir

- Modéliser avant de créer les tables.
- Chaque relation devient une clé étrangère ou une table de liaison.
