---
mot: SHARD
titre: "Partitionnement"
niveau: 3
voir_aussi: [STICKY, RESILIENCE, COLDSTART]
docs:
  - titre: "playwright.dev – Partitionnement"
    url: https://playwright.dev/docs/test-sharding
defis:
  - affirmation: "Un shard ne contient qu'une partie."
    reponse: vrai
    explication: "Un **shard** est une part d'un ensemble découpé entre plusieurs serveurs ou jobs."
    phrase: "Une part du tout."
  - affirmation: "Un shard est une copie complète."
    reponse: faux
    explication: "Une mauvaise clé surcharge un seul shard."
    phrase: "Découper n'est pas répliquer : chaque part ne contient qu'un morceau."
---

## Définition

Un **shard** est une part d'un ensemble découpé entre plusieurs serveurs ou jobs.

## Analogie

Des guichets par initiale.

## En pratique

```bash
npx playwright test --shard=1/4
```

## Pièges courants

- Découper n'est pas répliquer : chaque part ne contient qu'un morceau.
- Une mauvaise clé surcharge un seul shard.

## À retenir

- Une part du tout.
- Clé à bien choisir.
