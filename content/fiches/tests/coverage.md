---
mot: COVERAGE
titre: "Coverage"
niveau: 1
voir_aussi: [REPORT, PERCENT, QUALITY]
docs:
  - titre: "Jest – Configuration"
    url: https://jestjs.io/docs/configuration
defis:
  - affirmation: "La couverture mesure l'exécution, pas la vérification."
    reponse: vrai
    explication: "Un code peut tourner sans être contrôlé."
    phrase: "Elle mesure l'exécution, pas la vérification."
  - affirmation: "Viser 100 % de couverture est une preuve de qualité."
    reponse: faux
    explication: "Elle ne dit rien sur les assertions."
    phrase: "Viser 100 % comme preuve de qualité."
---

## Définition

La coverage, ou couverture, mesure **la part du code exécutée par les tests**. Elle montre surtout ce qui n'a jamais été testé.

## Analogie

Sur un plan de ville, les rues déjà parcourues sont surlignées : on voit celles jamais visitées, pas ce qu'on y a observé.

## En pratique

```bash
npx jest --coverage   # affiche le pourcentage par fichier
```

## Pièges courants

- Viser 100 % comme preuve de qualité.
- Écrire des tests sans assertion juste pour faire monter le chiffre.

## À retenir

- Elle mesure l'exécution, pas la vérification.
- Les lignes non couvertes sont les plus instructives.
