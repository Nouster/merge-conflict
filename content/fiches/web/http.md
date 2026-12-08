---
mot: HTTP
titre: HTTP
niveau: 1
voir_aussi: [REQUETE, REPONSE, URL, NAVIGATEUR]
docs:
  - titre: MDN – Aperçu du protocole HTTP
    url: https://developer.mozilla.org/fr/docs/Web/HTTP/Guides/Overview
defis:
  - affirmation: "HTTPS est un autre protocole que HTTP, avec ses propres méthodes."
    reponse: faux
    explication: "C'est le même HTTP, transporté dans une connexion chiffrée (TLS)."
    phrase: "Croire que HTTPS est un autre protocole : c'est HTTP dans une connexion chiffrée (TLS)."
  - affirmation: "En HTTP, c'est toujours le client qui commence l'échange."
    reponse: vrai
    explication: "Le client envoie une requête, le serveur répond."
    phrase: "Une requête du client, une réponse du serveur."
---

## Définition

**HTTP** (HyperText Transfer Protocol) est le **protocole** du Web : le client envoie une requête, le serveur renvoie une réponse. Chaque message est du texte lisible : une première ligne, des en-têtes, puis parfois un corps.

## Analogie

Un guichet : tu tends ton formulaire, l'employé te rend une réponse tamponnée. Il ne t'appelle jamais de lui-même.

## En pratique

```http
GET /livres/42 HTTP/1.1
Host: api.exemple.fr
Accept: application/json
```

## Pièges courants

- Croire que HTTPS est un autre protocole : c'est HTTP dans une connexion chiffrée (TLS).
- Penser que le serveur se souvient de l'échange précédent : chaque requête est indépendante.

## À retenir

- Une requête du client, une réponse du serveur.
- Du texte : première ligne, en-têtes, corps.
- HTTPS = HTTP chiffré.
