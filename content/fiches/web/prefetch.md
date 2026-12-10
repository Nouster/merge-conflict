---
mot: PREFETCH
titre: Préchargement
niveau: 3
voir_aussi: [LIEN, CHARGEMENT, CACHE]
docs:
  - titre: MDN – rel=prefetch
    url: https://developer.mozilla.org/fr/docs/Web/HTML/Reference/Attributes/rel/prefetch
defis:
  - affirmation: "`prefetch` charge la ressource en priorité, avant la page actuelle."
    reponse: faux
    explication: "Il la charge en tâche de fond, quand le réseau est libre."
    phrase: "`prefetch` charge en tâche de fond, quand le réseau est libre."
  - affirmation: "`preload` sert à la page actuelle, `prefetch` à la suivante."
    reponse: vrai
    explication: "Deux priorités différentes."
    phrase: "`preload` sert la page actuelle, `prefetch` la suivante."
---

## Définition

**prefetch** demande au navigateur de télécharger, **en tâche de fond**, une ressource dont la **page suivante** aura sans doute besoin. Elle est ensuite servie depuis le cache. À ne pas confondre avec `preload`, qui sert la page **actuelle**, en priorité.

## Analogie

Le serveur qui apporte déjà la carte des desserts pendant le plat principal.

## En pratique

```html
<link rel="prefetch" href="/paiement.js">
<link rel="preload" href="/police.woff2" as="font" crossorigin>
```

## Pièges courants

- Précharger des dizaines de pages que personne ne visitera, et gaspiller le forfait mobile.
- Utiliser `prefetch` pour une ressource urgente de la page actuelle.

## À retenir

- `prefetch` charge en tâche de fond, quand le réseau est libre.
- `preload` sert la page actuelle, `prefetch` la suivante.
