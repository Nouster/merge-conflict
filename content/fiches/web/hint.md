---
mot: "HINT"
titre: "Resource hints"
niveau: 3
voir_aussi: [DEFER, FCP]
docs:
  - titre: MDN
    url: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/link
defis:
  - reponse: vrai
    affirmation: "`preconnect` prépare la résolution DNS, la connexion TCP et le TLS avant la requête."
    explication: "La connexion est prête quand la requête arrive."
    phrase: "`preconnect` prépare la résolution DNS, la connexion TCP et le TLS avant la requête."
  - reponse: faux
    affirmation: "`preload` charge une ressource que la page n'utilisera peut-être jamais."
    explication: "`preload` charge une ressource que la page utilisera sûrement."
    phrase: "`preload` charge une ressource que la page utilisera sûrement."
---

## Définition

Les **resource hints** (`preconnect`, `prefetch`, `preload`) indiquent au navigateur qu'une ressource sera utile bientôt. Il peut alors ouvrir la connexion ou charger le fichier à l'avance.

## Analogie

Un serveur qui prépare la table avant l'arrivée des clients.

## En pratique

```html
<link rel="preconnect" href="https://fonts.example.com">
<link rel="preload" href="/hero.webp" as="image">
```

## Pièges courants

- Un `preload` inutile gaspille la bande passante du visiteur.
- Trop de `preconnect` ouvre des connexions qui expirent sans servir.

## À retenir

- `preconnect` prépare la résolution DNS, la connexion TCP et le TLS avant la requête.
- `preload` charge une ressource que la page utilisera sûrement.
