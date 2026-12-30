---
mot: BEARER
titre: "Bearer"
niveau: 2
voir_aussi: [JWT, HMAC]
docs:
  - titre: "MDN – Authorization"
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Authorization
defis:
  - affirmation: "Un jeton bearer volé suffit à se faire passer pour son propriétaire."
    reponse: vrai
    explication: "Le serveur accepte quiconque présente le jeton, sans vérifier qui l'envoie."
    phrase: "Un jeton bearer volé suffit à se faire passer pour son propriétaire."
  - affirmation: "Envoyer le jeton en clair sur HTTP reste sûr tant que le serveur est à jour."
    reponse: faux
    explication: "Sans HTTPS, le jeton est lisible sur le réseau, quelle que soit la version du serveur."
    phrase: "Envoyer le jeton en clair sans HTTPS le rend lisible sur le réseau."
---

## Définition

Le schéma **Bearer** envoie un jeton dans l'en-tête Authorization : celui qui le détient est considéré comme autorisé.

## Analogie

Un billet de concert au porteur : le vigile ne vérifie pas le nom, seulement le billet.

## En pratique

```http
GET /api/profil HTTP/1.1
Host: api.exemple.fr
Authorization: Bearer eyJhbGciOiJIUzI1NiJ9.e30.signature
```

## Pièges courants

- Un jeton bearer volé suffit à se faire passer pour son propriétaire.
- Envoyer le jeton en clair sans HTTPS le rend lisible sur le réseau.

## À retenir

- Bearer = « qui porte le jeton a accès ».
- Toujours transporter le jeton en HTTPS.
