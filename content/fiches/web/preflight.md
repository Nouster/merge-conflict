---
mot: PREFLIGHT
titre: Preflight
niveau: 3
voir_aussi: [CORS, ACCEPT, MIME]
docs:
  - titre: MDN – Requête de pré-vérification (glossaire)
    url: https://developer.mozilla.org/fr/docs/Glossary/Preflight_request
defis:
  - affirmation: "Le développeur doit écrire lui-même la requête OPTIONS du preflight."
    reponse: faux
    explication: "C'est le navigateur qui l'envoie tout seul."
    phrase: "OPTIONS, envoyé par le navigateur avant une requête non simple."
  - affirmation: "Voir deux requêtes pour un seul PUT dans l'onglet Réseau peut être normal."
    reponse: vrai
    explication: "Le preflight part d'abord, puis la vraie requête."
    phrase: "S'étonner de voir deux requêtes dans l'onglet Réseau : c'est le preflight, puis la vraie."
---

## Définition

Le **preflight** est une requête **OPTIONS** que le navigateur envoie **tout seul** avant une requête CORS « non simple » : méthode comme PUT ou DELETE, en-tête personnalisé, corps JSON. Le serveur répond quelles méthodes et quels en-têtes il accepte ; sinon, la vraie requête n'est jamais envoyée.

## Analogie

Appeler avant de passer : « je peux venir avec deux amis et un chien ? » Si c'est non, tu ne te déplaces pas.

## En pratique

```http
OPTIONS /api/commandes/42 HTTP/1.1
Host: api.exemple.fr
Origin: https://www.exemple.fr
Access-Control-Request-Method: PUT
Access-Control-Request-Headers: content-type

HTTP/1.1 204 No Content
Access-Control-Allow-Origin: https://www.exemple.fr
Access-Control-Allow-Methods: GET, PUT, DELETE
Access-Control-Allow-Headers: content-type
Access-Control-Max-Age: 600
```

## Pièges courants

- Exiger une authentification sur OPTIONS : le navigateur n'y joint pas les identifiants, et le preflight échoue.
- S'étonner de voir deux requêtes dans l'onglet Réseau : c'est le preflight, puis la vraie.

## À retenir

- OPTIONS, envoyé par le navigateur avant une requête non simple.
- Le serveur annonce les méthodes et en-têtes acceptés.
- `Access-Control-Max-Age` évite de le refaire à chaque fois.
