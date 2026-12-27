---
mot: FLAG
titre: Feature flag
niveau: 2
voir_aussi: [TRUNK, DEPLOYMENT, MAIN, FEATURE]
docs:
  - titre: Martin Fowler – Feature Toggles
    url: https://martinfowler.com/articles/feature-toggles.html
defis:
  - affirmation: "Un feature flag oblige à garder une branche ouverte."
    reponse: faux
    explication: "Il permet de fusionner tôt : le code inachevé est caché derrière un interrupteur."
    phrase: "Les laisser s'accumuler : le code devient un labyrinthe de conditions."
  - affirmation: "Une fois la fonction généralisée, il faut retirer le flag."
    reponse: vrai
    explication: "Sinon le code garde des chemins morts."
    phrase: "À retirer ensuite."
---

## Définition

Un **feature flag** (*feature toggle*) est un **interrupteur dans le code** qui active ou non une fonction. On peut **fusionner du code inachevé** dans `main` et **l'activer plus tard**, sans nouveau déploiement.

## Analogie

Un interrupteur derrière un rideau : la pièce est construite, mais l'éclairage reste éteint.

## En pratique

```bash
git grep -n "FEATURE_PANIER"       # retrouver tous les endroits qui dépendent du flag
git switch -c chore/retire-flag-panier   # le retirer une fois la fonction généralisée
```

## Pièges courants

- Les laisser s'accumuler : le code devient un labyrinthe de conditions.
- Tester seulement l'état activé : l'autre chemin est cassé sans qu'on le sache.

## À retenir

- Fusionner tôt, activer plus tard.
- À retirer ensuite.
