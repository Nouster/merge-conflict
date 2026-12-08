---
mot: REDIRECTION
titre: Redirection
niveau: 2
voir_aussi: [RESSOURCE, VERSIONING]
docs:
  - titre: MDN – Redirections en HTTP
    url: https://developer.mozilla.org/fr/docs/Web/HTTP/Guides/Redirections
defis:
  - affirmation: "Un 301 convient très bien à une redirection temporaire."
    reponse: faux
    explication: "Le navigateur garde un 301 en cache et ne revient plus à l'ancienne adresse."
    phrase: "Mettre un 301 pour un changement temporaire : les navigateurs le gardent en cache et ne reviennent plus."
  - affirmation: "La nouvelle adresse d'une redirection est dans l'en-tête Location."
    reponse: vrai
    explication: "Le client y va tout seul."
    phrase: "3xx + en-tête `Location`."
---

## Définition

Une **redirection** est une réponse **3xx** qui indique au client d'aller chercher la ressource ailleurs ; la nouvelle adresse est dans l'en-tête `Location`. **301** et **308** sont définitives, **302**, **303** et **307** temporaires.

## Analogie

Le panneau « Nous avons déménagé : 12 rue des Lilas » sur la porte de l'ancienne boutique.

## En pratique

```http
GET /ancien-catalogue HTTP/1.1
Host: www.exemple.fr

HTTP/1.1 301 Moved Permanently
Location: https://www.exemple.fr/catalogue
```

## Pièges courants

- Mettre un 301 pour un changement temporaire : les navigateurs le gardent en cache et ne reviennent plus.
- Créer une boucle (A → B → A) : le navigateur abandonne après une vingtaine de sauts.

## À retenir

- 3xx + en-tête `Location`.
- 301 et 308 définitives ; 302, 303 et 307 temporaires.
