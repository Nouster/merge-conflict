---
mot: MESSAGE
titre: Message HTTP
niveau: 1
voir_aussi: [REQUEST, RESPONSE, HEADER]
docs:
  - titre: MDN – Messages HTTP
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Messages
defis:
  - affirmation: "Une même connexion TCP peut transporter plusieurs messages HTTP à la suite."
    reponse: vrai
    explication: "Avec HTTP/1.1, la connexion persistante enchaîne les messages."
    phrase: "Confondre message et connexion : une même connexion TCP peut transporter plusieurs messages à la suite."
  - affirmation: "Toute requête HTTP doit obligatoirement avoir un corps."
    reponse: faux
    explication: "Le corps est facultatif ; une requête GET n'en a généralement pas."
    phrase: "Oublier que le corps est facultatif : une requête GET n'en a généralement pas."
---

## Définition

Un **message HTTP** est l'unité d'échange entre client et serveur : une **requête** ou une **réponse**, composée d'une ligne de départ, d'en-têtes et d'un corps optionnel.

## Analogie

Une lettre : l'enveloppe indique le destinataire (les en-têtes), le texte est le contenu (le corps).

## En pratique

```http
GET /index.html HTTP/1.1
Host: exemple.fr
```

## Pièges courants

- Confondre message et connexion : une même connexion TCP peut transporter plusieurs messages à la suite.
- Oublier que le corps est facultatif : une requête GET n'en a généralement pas.

## À retenir

- Un message est une requête ou une réponse.
- Ligne de départ, en-têtes, puis corps facultatif.
