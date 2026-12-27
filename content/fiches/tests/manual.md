---
mot: MANUAL
titre: "Test manuel"
niveau: 1
voir_aussi: [AUTOMATE, TEST, PAGE, BUTTON]
docs:
  - titre: "Playwright – Installation"
    url: https://playwright.dev/docs/intro
defis:
  - affirmation: "Un test manuel est exécuté par une personne."
    reponse: vrai
    explication: "C'est sa définition."
    phrase: "Manuel : une personne exécute et juge."
  - affirmation: "Refaire à la main les mêmes vérifications est la meilleure solution."
    reponse: faux
    explication: "Mieux vaut les automatiser."
    phrase: "Ce qui se répète souvent gagne à être automatisé."
---

## Définition

Un test **manuel** est **exécuté par une personne**, qui clique, observe et juge. Il est utile pour explorer, mais lent et difficile à répéter à l'identique.

## Analogie

Vérifier soi-même chaque porte avant de partir en vacances.

## En pratique

```text
1. Ouvrir la page du panier.
2. Ajouter un article.
3. Cliquer sur « Payer ».
4. Vérifier que le total est correct.
```

## Pièges courants

- Refaire à la main les mêmes vérifications à chaque livraison.
- Ne pas noter les étapes : personne ne peut rejouer le test.

## À retenir

- Manuel : une personne exécute et juge.
- Ce qui se répète souvent gagne à être automatisé.
