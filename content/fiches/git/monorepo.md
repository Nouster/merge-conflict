---
mot: MONOREPO
titre: Monorepo
niveau: 3
voir_aussi: [DEPOT, SPARSE, PARTIAL, FSMONITOR]
docs:
  - titre: Atlassian – Monorepos avec Git
    url: https://www.atlassian.com/fr/git/tutorials/monorepos
defis:
  - affirmation: "Un monorepo regroupe plusieurs projets dans un seul dépôt."
    reponse: faux
    explication: "C'est sa définition : une seule source de vérité, un seul historique."
    phrase: "Cloner un gros monorepo en entier : plusieurs gigaoctets pour rien."
  - affirmation: "Un monorepo facilite les changements qui touchent plusieurs projets."
    reponse: vrai
    explication: "Un seul commit peut tout modifier à la fois."
    phrase: "Clone partiel et sparse checkout."
---

## Définition

Un **monorepo** est un **dépôt unique qui contient plusieurs projets**. Il simplifie les changements qui **traversent plusieurs projets** et le partage du code, mais pose des **défis de taille** : clones lents, `status` lent.

## Analogie

Une immense bibliothèque : tout est au même endroit, mais il faut de bons plans pour s'y retrouver.

## En pratique

```bash
git clone --filter=blob:none --sparse https://github.com/equipe/monorepo.git
cd monorepo
git sparse-checkout set services/paiement      # on ne charge qu'un seul service
```

## Pièges courants

- Cloner un gros monorepo en entier : plusieurs gigaoctets pour rien.
- Un seul pipeline pour tout : le moindre commit relance tous les tests, sans règles de chemin.

## À retenir

- Un seul dépôt, plusieurs projets.
- Clone partiel et sparse checkout.
