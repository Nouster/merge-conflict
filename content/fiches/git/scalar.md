---
mot: SCALAR
titre: Scalar
niveau: 3
voir_aussi: [MONOREPO, PARTIAL, SPARSE, MAINTENANCE]
docs:
  - titre: Documentation Git – scalar
    url: https://git-scm.com/docs/scalar
defis:
  - affirmation: "Scalar est un outil indépendant de Git."
    reponse: faux
    explication: "Il est livré avec Git, depuis la version 2.38."
    phrase: "Cloner un gros dépôt à la main sans ces options : lent et lourd."
  - affirmation: "`scalar clone` configure tout pour un gros dépôt."
    reponse: vrai
    explication: "Clone partiel, sparse checkout et maintenance en arrière-plan."
    phrase: "Tout activer pour un gros dépôt."
---

## Définition

**Scalar** est un **outil livré avec Git** qui configure d'un coup tout ce qu'il faut pour un **très gros dépôt** : clone partiel, sparse checkout, surveillance du disque et maintenance.

## Analogie

Un kit de randonnée tout équipé pour une longue marche : on n'a pas à choisir chaque pièce.

## En pratique

```bash
scalar clone https://github.com/equipe/monorepo.git
cd monorepo/src
git status               # rapide, grâce aux réglages de Scalar
```

## Pièges courants

- Cloner un gros dépôt à la main sans ces options : lent et lourd.
- Croire qu'il remplace Git : il le configure.

## À retenir

- Livré avec Git.
- Tout activer pour un gros dépôt.
