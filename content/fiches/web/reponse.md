---
mot: REPONSE
titre: Réponse
niveau: 1
voir_aussi: [REQUETE, STATUT, ENTETE, CORPS]
docs:
  - titre: MDN – Messages HTTP
    url: https://developer.mozilla.org/fr/docs/Web/HTTP/Guides/Messages
defis:
  - affirmation: "Une API peut répondre 200 avec une erreur dans le corps, c'est la bonne pratique."
    reponse: faux
    explication: "Le client croit alors que tout s'est bien passé : on renvoie un code 4xx ou 5xx."
    phrase: "Renvoyer `200` avec une erreur dans le corps : le client croit que tout s'est bien passé."
  - affirmation: "Le code de statut se lit avant le corps de la réponse."
    reponse: vrai
    explication: "Il dit tout de suite si la demande a réussi."
    phrase: "Regarder le code de statut d'abord."
---

## Définition

La **réponse** est le message que le serveur renvoie : une ligne de statut (version, code, texte), des en-têtes, puis le corps. Le **code de statut** dit tout de suite si la demande a réussi.

## Analogie

Le guichet te rend ton dossier avec un tampon : « accepté », « introuvable » ou « fermé pour travaux ».

## En pratique

```http
HTTP/1.1 201 Created
Location: /commandes/7
Content-Type: application/json

{"id": 7, "statut": "en attente"}
```

## Pièges courants

- Renvoyer `200` avec une erreur dans le corps : le client croit que tout s'est bien passé.
- Croire que le serveur peut répondre sans qu'on lui ait rien demandé.

## À retenir

- Ligne de statut, en-têtes, corps.
- Regarder le code de statut d'abord.
