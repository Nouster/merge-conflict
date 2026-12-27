---
mot: FIX
titre: "Correctif (fix)"
niveau: 1
voir_aussi: [DEFECT, REVIEW, TEST, FAIL]
docs:
  - titre: "JUnit – Assertions"
    url: https://docs.junit.org/5.13.0/user-guide/#writing-tests-assertions
defis:
  - affirmation: "Un test qui reproduit le bug protège contre son retour."
    reponse: vrai
    explication: "Il échouera si le défaut réapparaît."
    phrase: "Corriger sans test : le bug peut revenir sans alerte."
  - affirmation: "Il est préférable de glisser d'autres changements dans un correctif."
    reponse: faux
    explication: "La relecture et le retour arrière deviennent difficiles."
    phrase: "Mélanger la correction avec d'autres changements."
---

## Définition

Un fix est **un changement qui répare un défaut**. On écrit d'abord un test qui reproduit le problème, puis on corrige jusqu'à ce qu'il passe.

## Analogie

Réparer une fuite puis rouvrir l'eau pour vérifier qu'elle a cessé.

## En pratique

```bash
git switch -c fix/total-negatif
npm test                       # le nouveau test échoue
# ... on corrige le code ...
npm test                       # il passe
git commit -am "fix: total négatif"
```

## Pièges courants

- Corriger sans test : le bug peut revenir sans alerte.
- Mélanger la correction avec d'autres changements.

## À retenir

- Reproduire, corriger, relancer.
- Un correctif, un sujet.
