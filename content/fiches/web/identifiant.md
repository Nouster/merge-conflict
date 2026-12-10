---
mot: IDENTIFIANT
titre: Identifiant dans l'URL
niveau: 2
voir_aussi: [RESSOURCE, UUID, SLUG]
docs:
  - titre: MDN – Identifier des ressources sur le Web
    url: https://developer.mozilla.org/fr/docs/Web/URI
defis:
  - affirmation: "L'identifiant d'un élément doit changer quand on modifie ses données."
    reponse: faux
    explication: "Il reste le même toute sa vie."
    phrase: "Il reste stable : modifier l'élément ne change pas son adresse."
  - affirmation: "Un identifiant peut être un nombre, un UUID ou un slug."
    reponse: vrai
    explication: "Il doit surtout être unique et stable."
    phrase: "Un identifiant peut être un nombre, un UUID ou un slug, pourvu qu'il soit unique."
---

## Définition

L'**identifiant** est le segment d'une URL qui désigne **un élément précis** d'une collection : `42` dans `/livres/42`. Il doit être **unique** dans la collection et **stable** : modifier le titre d'un livre ne change pas son adresse.

## Analogie

Le numéro de sécurité sociale : on change d'adresse ou de nom, pas de numéro.

## En pratique

```http
GET /livres/42 HTTP/1.1
Host: api.exemple.fr
```

## Pièges courants

- Mettre dans l'URL un identifiant qui change avec les données, comme un titre modifiable.
- Exposer des numéros qui se suivent sur des données privées : on devine les voisins.

## À retenir

- Un identifiant peut être un nombre, un UUID ou un slug, pourvu qu'il soit unique.
- Il reste stable : modifier l'élément ne change pas son adresse.
