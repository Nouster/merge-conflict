---
mot: TRACING
titre: "Traçage distribué"
niveau: 3
voir_aussi: [METRICS, MESH]
docs:
  - titre: "MDN – Developer tools"
    url: https://developer.mozilla.org/en-US/docs/Glossary/Developer_tools
defis:
  - affirmation: "Le traçage montre directement la ligne de code fautive."
    reponse: faux
    explication: "Il montre le chemin entre services et les durées, pas la ligne fautive."
    phrase: "Croire que le traçage montre le code défaillant : il montre surtout le chemin et les durées."
  - affirmation: "L'en-tête `traceparent` porte l'identifiant."
    reponse: vrai
    explication: "C'est le standard W3C pour propager le contexte de traçage."
    phrase: "L'en-tête `traceparent` porte l'identifiant."
---

## Définition

Le **traçage distribué** suit une requête à travers plusieurs services grâce à un identifiant propagé dans les en-têtes. On voit alors où le temps s'écoule entre les appels.

## Analogie

Les miettes du Petit Poucet, laissées à chaque carrefour pour retrouver le chemin parcouru.

## En pratique

```javascript
fetch("/api/orders", {
  headers: { traceparent: "00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01" }
});
```

## Pièges courants

- Croire que le traçage montre le code défaillant : il montre surtout le chemin et les durées.
- Oublier de propager l'identifiant : la chaîne se coupe au premier service.

## À retenir

- Le traçage relie les appels d'une même requête.
- L'en-tête `traceparent` porte l'identifiant.
