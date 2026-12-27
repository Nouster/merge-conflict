---
mot: BSON
titre: BSON
niveau: 3
voir_aussi: [JSON, JSONB]
docs:
  - titre: MongoDB – Types BSON
    url: https://www.mongodb.com/docs/manual/reference/bson-types/
defis:
  - affirmation: "BSON ajoute à JSON des types comme la date ou le binaire."
    reponse: vrai
    explication: "JSON ne connaît que quelques types de base ; BSON en ajoute."
    phrase: "BSON ajoute à JSON des types comme la date ou le binaire."
  - affirmation: "BSON est du texte lisible, exactement comme JSON."
    reponse: faux
    explication: "BSON est binaire : rapide à parcourir, mais illisible à l'œil."
    phrase: "BSON est binaire, il n'est pas du texte lisible."
---

## Définition

**BSON** (Binary JSON) est le format binaire dans lequel MongoDB stocke et transmet ses documents. Il garde la structure de JSON et ajoute des types comme la date, le binaire ou l'identifiant d'objet.

## Analogie

Le même courrier écrit à la main ou tapé dans une enveloppe scellée : le contenu est identique, mais on ne le lit qu'avec un outil adapté.

## En pratique

```text
mongodump --db shop --collection client
# écrit dump/shop/client.bson
# (et client.metadata.json à côté)
```

## Pièges courants

- BSON est binaire, il n'est pas du texte lisible : ouvrir un `.bson` dans un éditeur ne sert à rien.
- Un document BSON a une taille maximale (16 Mo) : un document trop gros est refusé.

## À retenir

- BSON est le format binaire de MongoDB, fondé sur JSON.
- Il ajoute des types que JSON n'a pas (date, binaire, identifiant).
- `mongodump` produit des fichiers `.bson`.
- BSON ajoute à JSON des types comme la date ou le binaire.
- BSON est binaire, il n'est pas du texte lisible.
