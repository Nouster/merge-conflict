---
mot: STARSCHEMA
titre: STARSCHEMA
niveau: 3
voir_aussi: [FACT, OLAP, MODEL]
docs:
  - titre: Wikipédia – Star schema
    url: https://en.wikipedia.org/wiki/Star_schema
defis:
  - affirmation: "Dans un schéma en étoile, les mesures sont dans la table de faits."
    reponse: vrai
    explication: "La table de faits stocke les montants et quantités ; les dimensions décrivent le contexte."
    phrase: "Les mesures (montants, quantités) sont dans la table de faits."
  - affirmation: "Un schéma en étoile est un modèle transactionnel strictement normalisé."
    reponse: faux
    explication: "Il est dénormalisé autour des faits pour accélérer l'analyse."
    phrase: "Il est dénormalisé autour des faits, pour accélérer l'analyse."
---

## Définition

Un **schéma en étoile** place une table de faits (les mesures : montants, quantités) au centre, entourée de tables de dimensions (qui, quoi, quand). Il est simple à interroger pour l'analyse OLAP.

## Analogie

Le tableau de bord d'un magasin : le chiffre des ventes au centre, avec les axes autour (produit, magasin, date) pour le découper.

## En pratique

```text
FAIT   vente(client_id, produit_id, date_id, montant)
DIM    client(id, nom, ville)
DIM    produit(id, libelle)
```

## Pièges courants

- Une dimension répète volontairement certaines valeurs : c'est un choix pour l'analyse, contrairement à la normalisation.
- Les mesures vont dans la table de faits, jamais dans les dimensions.

## À retenir

- Les mesures (montants, quantités) sont dans la table de faits.
- Les dimensions décrivent le qui, le quoi et le quand.
- Il est dénormalisé autour des faits, pour accélérer l'analyse.
