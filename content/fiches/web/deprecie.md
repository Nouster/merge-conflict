---
mot: DEPRECIE
titre: Déprécié
niveau: 2
voir_aussi: [VERSIONING, SUNSET, OPENAPI]
docs:
  - titre: MDN – En-tête Deprecation
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Deprecation
defis:
  - affirmation: "Un élément déprécié a déjà été supprimé."
    reponse: faux
    explication: "Il marche encore, mais va disparaître."
    phrase: "Un élément déprécié marche encore, mais va disparaître."
  - affirmation: "Marquer `deprecated: true` dans OpenAPI prévient les clients."
    reponse: vrai
    explication: "Avant le retrait."
    phrase: "`deprecated: true` dans OpenAPI prévient les clients avant le retrait."
---

## Définition

Un élément **déprécié** fonctionne **encore**, mais il est **déconseillé** et sera retiré plus tard. On le signale dans la doc (`deprecated: true` en OpenAPI) et parfois dans les réponses, pour laisser aux clients le temps de migrer.

## Analogie

Un produit en fin de série : encore en rayon, plus réapprovisionné.

## En pratique

```yaml
paths:
  /livres/recherche:
    get:
      deprecated: true
      summary: Remplacé par GET /livres?q=
```

## Pièges courants

- Supprimer une adresse sans l'avoir d'abord dépréciée.
- Déprécier sans indiquer ce qui la remplace.

## À retenir

- Un élément déprécié marche encore, mais va disparaître.
- `deprecated: true` dans OpenAPI prévient les clients avant le retrait.
