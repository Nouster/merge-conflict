---
mot: CORS
titre: CORS
niveau: 3
voir_aussi: [PREFLIGHT, ACCEPT, GATEWAY]
docs:
  - titre: MDN – Cross-Origin Resource Sharing (CORS)
    url: https://developer.mozilla.org/fr/docs/Web/HTTP/Guides/CORS
defis:
  - affirmation: "CORS empêche curl d'appeler l'API."
    reponse: faux
    explication: "Le blocage a lieu dans le navigateur ; curl n'est pas concerné."
    phrase: "Croire que CORS protège le serveur : il protège l'utilisateur dans son navigateur ; curl n'est pas concerné."
  - affirmation: "Un port différent suffit à faire une autre origine."
    reponse: vrai
    explication: "Une origine, c'est le protocole, le domaine et le port."
    phrase: "Autre domaine, protocole ou port = autre origine."
---

## Définition

**CORS** (Cross-Origin Resource Sharing) est le mécanisme par lequel un serveur **autorise** des pages d'une **autre origine** (autre domaine, protocole ou port) à lire ses réponses. Par défaut, le navigateur bloque ces lectures (politique de même origine) ; l'en-tête `Access-Control-Allow-Origin` lève le blocage pour les origines qu'il nomme.

## Analogie

Un videur avec la liste des invités : la liste vient de l'organisateur (le serveur), mais c'est le videur (le navigateur) qui l'applique.

## En pratique

```http
GET /api/livres HTTP/1.1
Host: api.exemple.fr
Origin: https://www.exemple.fr

HTTP/1.1 200 OK
Access-Control-Allow-Origin: https://www.exemple.fr
Vary: Origin
Content-Type: application/json

[{"id": 42}]
```

## Pièges courants

- Croire que CORS protège le serveur : il protège l'utilisateur dans son navigateur ; curl n'est pas concerné.
- Mettre `Access-Control-Allow-Origin: *` avec des cookies : le navigateur refuse, et ce serait dangereux.
- Chercher l'erreur côté page : c'est le serveur qui doit envoyer les en-têtes.

## À retenir

- Appliqué par le navigateur, configuré par le serveur.
- Autre domaine, protocole ou port = autre origine.
- Les en-têtes `Access-Control-*` disent qui est autorisé.
