---
mot: BUGS
titre: Les bugs
niveau: 2
voir_aussi: [DEFECT, ISSUE, FAILURE, FIX]
docs:
  - titre: pytest – Skip et xfail
    url: https://docs.pytest.org/en/stable/how-to/skipping.html
defis:
  - affirmation: "Les tests révèlent des défauts sans prouver leur absence."
    reponse: vrai
    explication: "On ne peut pas essayer tous les cas."
    phrase: "Les tests révèlent des défauts sans prouver leur absence."
  - affirmation: "Une suite verte prouve que le code n'a aucun défaut."
    reponse: faux
    explication: "Elle ne porte que sur les cas essayés."
    phrase: "Croire qu'une suite verte prouve l'absence de défaut."
---

## Définition

Les **bugs** sont des **erreurs dans le code qui provoquent un comportement non voulu**. Les tests aident à les révéler, mais **ne prouvent jamais qu'il n'en reste aucun**.

## Analogie

Les fuites d'un toit : la pluie en révèle certaines, un temps sec ne prouve pas qu'il est étanche.

## En pratique

```text
Corriger un bug :
  1. le reproduire avec un test qui échoue
  2. corriger le code
  3. voir le test passer
  4. garder le test contre la régression
```

## Pièges courants

- Croire qu'une suite verte prouve l'absence de défaut.
- Corriger sans test de reproduction : le défaut peut revenir.

## À retenir

- Reproduire d'abord, corriger ensuite.
- Les tests révèlent des défauts sans prouver leur absence.
