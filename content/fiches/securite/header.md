---
mot: HEADER
titre: En-tête HTTP
niveau: 2
voir_aussi: [CSP, HSTS, ORIGIN]
docs:
  - titre: MDN – HTTP headers
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers
defis:
  - affirmation: "Un client ne peut pas falsifier les en-têtes qu'il envoie."
    reponse: faux
    explication: "Il les écrit librement."
    phrase: "Un en-tête reçu n'est pas une preuve."
  - affirmation: "Certains en-têtes de réponse demandent au navigateur d'être plus strict."
    reponse: vrai
    explication: "CSP et HSTS en sont."
    phrase: "Des en-têtes renforcent la sécurité."
---

## Définition

Un **en-tête HTTP** est une **information jointe à une requête ou à une réponse**, sous la forme `Nom: valeur`. Plusieurs en-têtes de réponse activent des protections du navigateur.

## Analogie

Les mentions sur une enveloppe : expéditeur, urgence, « ne pas plier ».

## En pratique

```bash
curl -sI https://example.com        # affiche les en-têtes de réponse
curl -H 'X-Forwarded-For: 1.2.3.4' http://localhost:8080   # falsifiable
```

## Pièges courants

- Fonder un contrôle d'accès sur un en-tête choisi par le client.
- Exposer la version du serveur.

## À retenir

- Un en-tête reçu n'est pas une preuve.
- Des en-têtes renforcent la sécurité.
- Envoyés par le client : non fiables.
- Envoyés par le serveur : CSP, HSTS, nosniff.
