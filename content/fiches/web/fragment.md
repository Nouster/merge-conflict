---
mot: FRAGMENT
titre: Fragment d'URL
niveau: 3
voir_aussi: []
docs:
- titre: Documentation Fragment d'URL
  url: https://developer.mozilla.org/fr/docs/Web/URI/Reference/Fragment
defis:
- affirmation: Changer le fragment ne recharge pas la page.
  reponse: vrai
  explication: Le fragment reste dans le navigateur et n'est pas envoyé au serveur.
  phrase: Le fragment reste dans le navigateur et n'est pas envoyé au serveur.
- affirmation: Le serveur lit le fragment dans la requête HTTP.
  reponse: faux
  explication: Il n'arrive pas dans la requête, il faut un paramètre.
  phrase: 'Lire le fragment côté serveur : il n''arrive pas dans la requête, il faut un paramètre.'
---

## Définition

Le fragment est **la partie d'une URL placée après le signe #**, qui désigne un endroit dans le document. Le navigateur le garde pour lui et ne l'envoie pas au serveur.

## Analogie

Un marque-page glissé dans un livre, le libraire vend le même livre et seul le lecteur voit la page marquée.

## En pratique

```javascript
const url = new URL('https://exemple.com/doc?v=2#tarifs');
console.log(url.hash);   // '#tarifs', la partie restée côté client
console.log(url.search); // '?v=2', envoyé au serveur
```

## Pièges courants

- Lire le fragment côté serveur : il n'arrive pas dans la requête, il faut un paramètre.
- Croire que changer le fragment recharge la page : le navigateur défile seulement et déclenche hashchange.

## À retenir

- Le fragment reste dans le navigateur et n'est pas envoyé au serveur.
- Il désigne souvent une ancre portant le même id.
