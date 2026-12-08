---
mot: NAVIGATEUR
titre: Navigateur
niveau: 1
voir_aussi: [HTTP, URL, DNS, API]
docs:
  - titre: MDN – Comment fonctionne le Web
    url: https://developer.mozilla.org/fr/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works
defis:
  - affirmation: "Le navigateur est le seul programme qui peut appeler un serveur web."
    reponse: faux
    explication: "Une appli mobile, un script ou curl parlent aussi HTTP."
    phrase: "Croire que le navigateur est le seul client possible : une API est surtout appelée par d'autres programmes."
  - affirmation: "Tout le JavaScript envoyé au navigateur peut être lu par l'utilisateur."
    reponse: vrai
    explication: "Il suffit d'ouvrir les outils de développement."
    phrase: "Ce qu'il reçoit, l'utilisateur peut le lire."
---

## Définition

Le **navigateur** est un **client HTTP** : il envoie les requêtes, reçoit le HTML, les images et le JavaScript, puis assemble la page à l'écran. Ce n'est qu'un client parmi d'autres : une appli mobile ou un script parlent aussi HTTP.

## Analogie

Un libraire qui va chercher le texte, les illustrations et la couverture, puis te tend le livre relié.

## En pratique

```http
GET / HTTP/1.1
Host: www.exemple.fr
User-Agent: Mozilla/5.0 (X11; Linux x86_64; rv:133.0) Gecko/20100101 Firefox/133.0
Accept: text/html
Accept-Language: fr-FR
```

## Pièges courants

- Croire que le navigateur est le seul client possible : une API est surtout appelée par d'autres programmes.
- Penser que le code JavaScript reçu est caché : n'importe qui peut le lire dans les outils de développement.

## À retenir

- Un client HTTP qui affiche des pages.
- Ce qu'il reçoit, l'utilisateur peut le lire.
