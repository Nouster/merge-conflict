---
mot: HEADER
titre: En-tête HTTP
niveau: 1
voir_aussi: [REQUEST, CONTENT, HOST]
docs:
  - titre: "MDN – Glossaire : En-tête HTTP"
    url: https://developer.mozilla.org/en-US/docs/Glossary/HTTP_header
defis:
  - affirmation: "Les noms d'en-têtes HTTP ne sont pas sensibles à la casse."
    reponse: vrai
    explication: "Host et host désignent le même en-tête ; la casse n'a pas d'importance."
    phrase: "Croire que les noms d'en-têtes sont sensibles à la casse : Host et host désignent le même en-tête."
  - affirmation: "Les en-têtes font partie du contenu affiché dans la page."
    reponse: faux
    explication: "Les en-têtes décrivent le message ; ils ne sont pas affichés."
    phrase: "Oublier que les en-têtes ne sont pas des données de la page : ils décrivent le message, sans s'afficher."
---

## Définition

Un **en-tête** HTTP (header) est une ligne `nom: valeur` placée avant le corps d'un message. Il transporte des métadonnées : type du contenu, hôte visé, cookies, cache.

## Analogie

L'étiquette d'un colis : destinataire, fragile, avant qu'on ouvre le paquet.

## En pratique

```http
GET /contact HTTP/1.1
Host: exemple.fr
Accept: text/html
```

## Pièges courants

- Croire que les noms d'en-têtes sont sensibles à la casse : Host et host désignent le même en-tête.
- Oublier que les en-têtes ne sont pas des données de la page : ils décrivent le message, sans s'afficher.

## À retenir

- Un en-tête est une paire nom: valeur, placée avant le corps.
- Il porte des métadonnées : type, hôte, cache, cookies.
