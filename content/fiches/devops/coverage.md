---
mot: COVERAGE
titre: "Couverture de code"
niveau: 2
voir_aussi: [BUMP, GZIP, MINOR]
docs:
  - titre: "www.jacoco.org – Couverture de code"
    url: https://www.jacoco.org/jacoco/trunk/doc/
defis:
  - affirmation: "La couverture montre du code jamais exécuté par les tests."
    reponse: vrai
    explication: "Elle montre les zones jamais essayées."
    phrase: "Part exécutée."
  - affirmation: "100 % de couverture prouve l'absence de bug."
    reponse: faux
    explication: "Viser 100 % pousse à écrire des tests creux."
    phrase: "Une ligne exécutée n'est pas forcément vérifiée."
---

## Définition

La **couverture** mesure la part du code exécutée par les tests. Elle montre les zones jamais essayées.

## Analogie

Les rues d'un plan déjà parcourues.

## En pratique

```bash
npx c8 npm test   # couverture du code exécuté
```

## Pièges courants

- Une ligne exécutée n'est pas forcément vérifiée.
- Viser 100 % pousse à écrire des tests creux.

## À retenir

- Part exécutée.
- Indice, pas preuve.
