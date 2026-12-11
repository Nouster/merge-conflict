---
mot: PLAYWRIGHT
titre: Playwright
niveau: 3
voir_aussi: [INTEGRATION, PYRAMIDE, FLAKY]
docs:
  - titre: Playwright – Documentation
    url: https://playwright.dev/docs/intro
defis:
  - affirmation: "`waitForTimeout` rend les tests Playwright plus fiables."
    reponse: faux
    explication: "Le test devient lent et instable ; mieux vaut attendre un élément."
    phrase: "Ajouter des pauses fixes (`waitForTimeout`) : le test devient lent et instable, mieux vaut attendre un élément."
  - affirmation: "Playwright attend les éléments tout seul."
    reponse: vrai
    explication: "Pas besoin de pauses fixes."
    phrase: "Attend les éléments tout seul."
---

## Définition

**Playwright** est un outil de tests **de bout en bout** : il pilote un vrai navigateur (Chromium, Firefox, WebKit), clique, tape et vérifie ce que voit l'utilisateur. Il attend automatiquement que les éléments soient prêts avant d'agir.

## Analogie

Un testeur robot assis devant l'écran : il suit le parcours d'un client, bouton après bouton, et note ce qui cloche.

## En pratique

```bash
# Installer les navigateurs puis lancer les tests de bout en bout
npx playwright install chromium
npx playwright test --project=chromium
# Rejouer un échec pas à pas :
npx playwright show-report
```

## Pièges courants

- Ajouter des pauses fixes (`waitForTimeout`) : le test devient lent et instable, mieux vaut attendre un élément.
- Tout tester en bout de bout : ces tests sont lents, la pyramide en garde peu.

## À retenir

- Tests de bout en bout dans un vrai navigateur.
- Attend les éléments tout seul.
