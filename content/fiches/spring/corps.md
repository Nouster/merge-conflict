---
mot: CORPS
titre: Corps
niveau: 1
voir_aussi: [JSON, REQUETE, STATUT]
docs:
  - titre: MDN – Messages HTTP
    url: https://developer.mozilla.org/fr/docs/Web/HTTP/Messages
defis:
  - affirmation: "Un `GET` envoie normalement un corps de requête."
    reponse: faux
    explication: "Ce sont `POST` et `PUT` qui en envoient un."
    phrase: "Chercher un corps dans un `GET` : il n'en porte presque jamais."
  - affirmation: "`@RequestBody` lit le corps de la requête."
    reponse: vrai
    explication: "Spring le convertit en objet Java."
    phrase: "Le corps porte les données du message."
---

## Définition

Le **corps** est la **partie d'un message HTTP qui porte les données**, souvent du JSON. En-têtes d'abord, ligne vide, puis corps.

## Analogie

Une lettre : l'enveloppe avec l'adresse (les en-têtes) et le contenu à l'intérieur (le corps).

## En pratique

```http
POST /chats HTTP/1.1
Content-Type: application/json

{ "nom": "Felix" }
```

## Pièges courants

- Chercher un corps dans un `GET` : il n'en porte presque jamais.
- Oublier `Content-Type` : le serveur ne sait pas comment le lire.

## À retenir

- Le corps porte les données du message.
- `@RequestBody` le lit côté Spring.
