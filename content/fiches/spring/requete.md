---
mot: REQUETE
titre: Requête HTTP
niveau: 1
voir_aussi: [CORPS, ENDPOINT, STATUT, CONTROLLER]
docs:
  - titre: MDN – Messages HTTP
    url: https://developer.mozilla.org/fr/docs/Web/HTTP/Messages
defis:
  - affirmation: "Une requête HTTP part du serveur vers le client."
    reponse: faux
    explication: "Le client l'envoie, le serveur répond."
    phrase: "Penser qu'une requête est toujours une page web : une API en reçoit sans écran."
  - affirmation: "Une requête contient une méthode, une URL et des en-têtes."
    reponse: vrai
    explication: "Le corps est facultatif."
    phrase: "Méthode + URL + en-têtes (+ corps)."
---

## Définition

Une **requête HTTP** est le **message qu'un client envoie à un serveur** : une méthode, une URL, des en-têtes, parfois un corps. Le serveur répond par un statut.

## Analogie

Une commande passée au comptoir : ce que tu veux et pour qui, avant la réponse du cuisinier.

## En pratique

```http
GET /chats/3 HTTP/1.1
Host: localhost:8080
Accept: application/json
```

## Pièges courants

- Penser qu'une requête est toujours une page web : une API en reçoit sans écran.
- Oublier que chaque requête est indépendante : le serveur ne garde rien d'office.

## À retenir

- Méthode + URL + en-têtes (+ corps).
- Elle précède toujours une réponse.
