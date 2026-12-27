---
mot: ODATA
titre: "OData"
niveau: 2
voir_aussi: [EXPAND, FIELDS]
docs:
  - titre: "OData – site officiel"
    url: https://www.odata.org/
defis:
  - affirmation: "OData normalise des options de requête comme $filter et $select."
    reponse: vrai
    explication: "Ces options sont décrites par la spécification, pas inventées par chaque serveur."
    phrase: "Confondre OData avec une simple API REST : il impose des conventions de requête ($filter, $select) normalisées."
  - affirmation: "Toutes les implémentations OData acceptent exactement les mêmes options."
    reponse: faux
    explication: "Le niveau de support varie selon le serveur et la version."
    phrase: "Espérer que chaque serveur OData accepte exactement les mêmes options : le niveau de support varie."
---

## Définition

**OData** (Open Data Protocol) est un protocole REST normalisé par l'OASIS, qui décrit comment filtrer, trier et développer les ressources dans l'URL, avec des options comme `$filter` et `$select`.

## Analogie

Une prise normalisée : elle se branche partout, mais l'appareil branché n'offre pas forcément toutes les fonctions.

## En pratique

```http
GET /Produits?$filter=Prix%20lt%2020&$select=Nom HTTP/1.1
Host: api.exemple.fr
```

## Pièges courants

- Confondre OData avec une simple API REST : il impose des conventions de requête ($filter, $select) normalisées.
- Espérer que chaque serveur OData accepte exactement les mêmes options : le niveau de support varie.

## À retenir

- OData = REST et options de requête normalisées.
- Le support réel dépend de chaque serveur.
