---
mot: STATUS
titre: Code de statut
niveau: 1
voir_aussi: [RESPONSE, CLIENT, SERVER]
docs:
  - titre: MDN – Codes de statut HTTP
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status
defis:
  - affirmation: "Un code 404 signifie que la ressource demandée est introuvable."
    reponse: vrai
    explication: "Le code 404 indique que le serveur ne trouve pas la ressource à cette adresse."
    phrase: "Confondre 404 et 500 : 404 dit que la ressource n'existe pas, 500 que le serveur a échoué."
  - affirmation: "Un code 200 garantit que le contenu affiché est correct."
    reponse: faux
    explication: "Une erreur applicative peut être renvoyée avec un code 200."
    phrase: "Croire qu'un code 200 garantit une page correcte : une erreur peut être affichée avec un code 200."
---

## Définition

Le **code de statut** est un nombre à trois chiffres dans la première ligne d'une réponse HTTP. Il indique le résultat : **2xx** succès, **3xx** redirection, **4xx** erreur du client, **5xx** erreur du serveur.

## Analogie

Le verdict d'un guichet : « c'est bon », « allez ailleurs », « introuvable » ou « panne ».

## En pratique

```http
HTTP/1.1 404 Not Found
Content-Type: text/html
```

## Pièges courants

- Confondre 404 et 500 : 404 dit que la ressource n'existe pas, 500 que le serveur a échoué.
- Croire qu'un code 200 garantit une page correcte : une erreur peut être affichée avec un code 200.

## À retenir

- 2xx succès, 3xx redirection, 4xx erreur client, 5xx erreur serveur.
- La première ligne de la réponse porte le code.
