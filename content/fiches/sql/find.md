---
mot: FIND
titre: Find (MongoDB)
niveau: 3
voir_aussi: [CRUD, JSON, NOSQL]
docs:
  - titre: Documentation MongoDB – db.collection.find()
    url: https://www.mongodb.com/docs/manual/reference/method/db.collection.find/
defis:
  - affirmation: "find() sans filtre renvoie seulement le premier document de la collection."
    reponse: faux
    explication: "Sans filtre, find() renvoie tous les documents, ce qui peut être lourd."
    phrase: "Un find sans filtre renvoie toute la collection : sans limite, c'est lourd."
  - affirmation: "find() filtre les documents côté base, comme le WHERE de SQL."
    reponse: vrai
    explication: "Le filtre est appliqué par le serveur, avant le transfert vers l'application."
    phrase: "Filtrer côté base, comme WHERE."
---

## Définition

**`find`** est l'équivalent MongoDB de `SELECT` : il lit les **documents** d'une collection qui correspondent à un filtre. Le second argument choisit les champs à renvoyer.

## Analogie

Demander à un fichier de cartes de visite toutes celles d'une ville : on ne lit que les cartes utiles. L'analogie s'arrête là : les documents d'une même collection peuvent avoir des champs différents.

## En pratique

```javascript
db.client.find({ ville: "Lyon" }, { nom: 1, _id: 0 })
```

## Pièges courants

- Un find sans filtre renvoie toute la collection : sans limite, c'est lourd.
- Croire que find renvoie un tableau : c'est un curseur qu'on parcourt ou qu'on convertit (toArray).

## À retenir

- find(filtre, projection).
- Filtrer côté base, comme WHERE.
- On travaille sur des documents, pas sur des lignes.
