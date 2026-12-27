---
mot: "SELF"
titre: "Lien self"
niveau: 2
voir_aussi: [NEXT, RELATION]
docs:
  - titre: MDN
    url: https://developer.mozilla.org/en-US/docs/Web/API/Window/self
defis:
  - reponse: vrai
    affirmation: "Dans une page web classique, self et window désignent le même objet global."
    explication: "self est le lien qui pointe vers la ressource elle-même."
    phrase: "Dans une page web classique, self et window désignent le même objet global."
  - reponse: faux
    affirmation: "Le lien self renvoie toujours à la page suivante d'une liste."
    explication: "Le lien self désigne la ressource courante, non la page suivante."
    phrase: "Ne pas confondre self et next : self renvoie à la ressource actuelle, next à la suivante."
---

## Définition

Dans une réponse d'API hypermédia, le lien **self** pointe vers la ressource elle-même, ce qui permet de la relire ou de la modifier. En JavaScript, `self` est une variable globale qui désigne l'objet global, donc `window` dans un navigateur.

## Analogie

C'est la carte « Vous êtes ici » sur un plan : elle désigne l'endroit où l'on se trouve.

## En pratique

```javascript
const links = {
  self: "https://api.example.com/articles/42",
  next: "https://api.example.com/articles?page=3"
};
console.log(links.self);
```

## Pièges courants

- Ne pas confondre self et next : self renvoie à la ressource actuelle, next à la suivante.
- La clé self dans un JSON est une convention d'API, pas un mot réservé du protocole HTTP.

## À retenir

- Le lien self désigne la ressource courante, pas une autre ressource.
- Dans une page web classique, self et window désignent le même objet global.
