---
mot: SEGMENT
titre: Segment de chemin
niveau: 1
voir_aussi: [URL, SLASH, RESSOURCE]
docs:
  - titre: MDN – Qu'est-ce qu'une URL ?
    url: https://developer.mozilla.org/fr/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_URL
defis:
  - affirmation: "`/livres/42` contient un seul segment."
    reponse: faux
    explication: "Il en contient deux : `livres` et `42`."
    phrase: "`/livres/42` contient deux segments."
  - affirmation: "Un framework web lit les segments pour trouver le code à appeler."
    reponse: vrai
    explication: "C'est le routage."
    phrase: "Un framework web lit les segments pour trouver le code à appeler."
---

## Définition

Un **segment** est un morceau du chemin d'une URL, entre deux `/`. Dans `/livres/42/avis`, il y en a trois : une collection, un identifiant, une sous-collection.

## Analogie

Les étages, couloirs et numéros de porte d'un grand bâtiment.

## En pratique

```javascript
const segments = new URL("https://exemple.fr/livres/42/avis").pathname.split("/").filter(Boolean);
console.log(segments); // [ 'livres', '42', 'avis' ]
```

## Pièges courants

- Empiler trop de segments : l'adresse devient illisible.
- Mettre une valeur qui contient `/` dans un segment sans l'encoder.

## À retenir

- `/livres/42` contient deux segments.
- Un framework web lit les segments pour trouver le code à appeler.
