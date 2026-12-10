---
mot: ENCODAGE
titre: Encodage d'URL (percent-encoding)
niveau: 1
voir_aussi: [POURCENT, URL, ADRESSE]
docs:
  - titre: MDN – Percent-encoding
    url: https://developer.mozilla.org/fr/docs/Glossary/Percent-encoding
defis:
  - affirmation: "On peut mettre des espaces telles quelles dans une URL."
    reponse: faux
    explication: "On les encode en `%20`."
    phrase: "Une espace s'encode en `%20`."
  - affirmation: "`encodeURIComponent` encode une valeur avant de la mettre dans une URL."
    reponse: vrai
    explication: "En JavaScript."
    phrase: "`encodeURIComponent` encode une valeur avant de la mettre dans une URL."
---

## Définition

L'**encodage d'URL** remplace les caractères interdits ou spéciaux (espace, accent, `&`, `?`) par `%` suivi de leur code en hexadécimal : une espace devient `%20`, « é » devient `%C3%A9`.

## Analogie

Mettre un objet fragile dans un carton pour qu'il passe la poste sans casser.

## En pratique

```javascript
const recherche = "café & croissant";
const url = "/recherche?q=" + encodeURIComponent(recherche);
console.log(url); // /recherche?q=caf%C3%A9%20%26%20croissant
```

## Pièges courants

- Oublier d'encoder un `&` dans une valeur : il coupe le paramètre en deux.
- Encoder deux fois : `%20` devient `%2520`.

## À retenir

- Une espace s'encode en `%20`.
- `encodeURIComponent` encode une valeur avant de la mettre dans une URL.
