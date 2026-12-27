---
mot: REPEAT
titre: Répéter un test
niveau: 3
voir_aussi: [FLAKY, EACH, RUN, STABLE]
docs:
  - titre: Playwright – Command line
    url: https://playwright.dev/docs/test-cli
defis:
  - affirmation: "Une série de succès ne prouve pas qu'un test est stable."
    reponse: vrai
    explication: "Une course rare peut rester cachée."
    phrase: "Une suite de succès ne prouve pas la stabilité."
  - affirmation: "Les reprises automatiques corrigent la cause d'un test instable."
    reponse: faux
    explication: "Elles ne font que la masquer."
    phrase: "Masquer l'instabilité avec des reprises automatiques."
---

## Définition

Répéter un test, c'est **l'exécuter de nombreuses fois pour débusquer un comportement instable**. Playwright offre `--repeat-each` et JUnit `@RepeatedTest`.

## Analogie

Lancer un dé cent fois pour voir s'il est pipé, au lieu d'une seule.

## En pratique

```bash
# rejoue chaque test 20 fois pour chasser les instables
npx playwright test panier.spec.ts --repeat-each=20

# sans reprise, pour voir chaque échec
npx playwright test --repeat-each=20 --retries=0
```

## Pièges courants

- Conclure qu'un test est stable après quelques succès.
- Masquer l'instabilité avec des reprises automatiques.

## À retenir

- La répétition révèle les tests instables.
- Une suite de succès ne prouve pas la stabilité.
