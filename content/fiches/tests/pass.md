---
mot: PASS
titre: "Test réussi (pass)"
niveau: 1
voir_aussi: [FAIL, GREEN, SUITE, ASSERTION]
docs:
  - titre: "Jest – Expect"
    url: https://jestjs.io/docs/expect
defis:
  - affirmation: "Un test jamais vu en échec mérite la méfiance."
    reponse: vrai
    explication: "Il pourrait réussir pour de mauvaises raisons."
    phrase: "Se fier à un test qu'on n'a jamais vu échouer."
  - affirmation: "Une suite entièrement réussie prouve qu'il n'y a aucun bug."
    reponse: faux
    explication: "Elle ne couvre que les cas testés."
    phrase: "Croire qu'une suite verte prouve que le programme n'a aucun bug."
---

## Définition

Un test est « pass » quand **toutes ses vérifications ont réussi** et qu'aucune erreur n'est survenue. Cela prouve les cas testés, pas l'absence de bugs.

## Analogie

Le contrôle technique validé : les points vérifiés sont bons, pas forcément toute la voiture.

## En pratique

```text
PASS  ./panier.test.js
  ✓ total vide vaut 0 (2 ms)
  ✓ total de deux articles (1 ms)

Tests: 2 passed, 2 total
```

## Pièges courants

- Croire qu'une suite verte prouve que le programme n'a aucun bug.
- Se fier à un test qu'on n'a jamais vu échouer.

## À retenir

- Pass : les cas testés sont bons.
- Voir d'abord le test échouer.
