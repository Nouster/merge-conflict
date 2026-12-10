---
mot: FRAGMENT
titre: Fragment d'URL (#)
niveau: 1
voir_aussi: [URL, SEGMENT, LIEN]
docs:
  - titre: "MDN – URI : fragment"
    url: https://developer.mozilla.org/fr/docs/Web/URI/Reference/Fragment
defis:
  - affirmation: "Le serveur reçoit le fragment `#avis` d'une adresse."
    reponse: faux
    explication: "Le navigateur le garde pour lui."
    phrase: "Le navigateur garde le fragment pour lui ; le serveur ne le reçoit jamais."
  - affirmation: "Un fragment peut viser l'`id` d'un élément de la page."
    reponse: vrai
    explication: "Le navigateur y fait défiler."
    phrase: "Un fragment peut viser l'`id` d'un élément de la page."
---

## Définition

Le **fragment** est la fin d'une URL après `#`. Il désigne une **partie de la page**, souvent l'`id` d'un élément. Le navigateur ne l'envoie **jamais** au serveur.

## Analogie

Le marque-page glissé dans un livre : le libraire ne le voit pas.

## En pratique

```html
<a href="#avis">Voir les avis</a>
<h2 id="avis">Avis des lecteurs</h2>
```

## Pièges courants

- Compter sur le serveur pour lire le fragment.
- Changer l'`id` d'un titre et casser tous les liens qui y menaient.

## À retenir

- Le navigateur garde le fragment pour lui ; le serveur ne le reçoit jamais.
- Un fragment peut viser l'`id` d'un élément de la page.
