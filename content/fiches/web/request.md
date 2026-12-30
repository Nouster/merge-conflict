---
mot: REQUEST
titre: Requête HTTP
niveau: 1
voir_aussi: [RESPONSE, CLIENT, HEADER]
docs:
  - titre: MDN – Request (API Fetch)
    url: https://developer.mozilla.org/en-US/docs/Web/API/Request
defis:
  - affirmation: "Un GET transporte ses données dans le corps de la requête."
    reponse: faux
    explication: "Un GET passe ses paramètres dans l'URL ; son corps n'a pas de sens utile."
    phrase: "Croire qu'un GET peut transporter des données dans son corps : ses données passent dans l'URL."
  - affirmation: "Un navigateur envoie plusieurs requêtes pour afficher une seule page."
    reponse: vrai
    explication: "Chaque ressource de la page, HTML, CSS, images, scripts, a sa propre requête."
    phrase: "Un navigateur envoie plusieurs requêtes pour une seule page : HTML, CSS, images, scripts."
---

## Définition

Une **requête** HTTP est le message envoyé par le client : une méthode (GET, POST…), une URL, des en-têtes et un corps facultatif. En JavaScript, l'objet Request la représente.

## Analogie

Le bon de commande remis au guichet : ce que je veux, où, et avec quelles précisions.

## En pratique

```http
POST /connexion HTTP/1.1
Host: exemple.fr
Content-Type: application/json
```

## Pièges courants

- Confondre requête et réponse : la requête part du client, la réponse revient du serveur.
- Croire qu'un GET peut transporter des données dans son corps : ses données passent dans l'URL.

## À retenir

- Une requête = méthode, URL, en-têtes, corps facultatif.
- Un navigateur envoie plusieurs requêtes pour une seule page : HTML, CSS, images, scripts.
