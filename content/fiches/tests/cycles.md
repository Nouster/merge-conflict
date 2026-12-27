---
mot: CYCLES
titre: Dépendances cycliques
niveau: 3
voir_aussi: [ARCHITECTURE, IMPORT, MODULE, LINT]
docs:
  - titre: ArchUnit – User Guide
    url: https://www.archunit.org/userguide/html/000_Index.html#_cycle_checks
defis:
  - affirmation: "Une interface peut aider à casser un cycle de dépendances."
    reponse: vrai
    explication: "Elle inverse un sens de dépendance."
    phrase: "Une interface peut inverser une dépendance et casser le cycle."
  - affirmation: "Tout réunir dans un paquet géant est la bonne façon de supprimer un cycle."
    reponse: faux
    explication: "Cela masque le problème."
    phrase: "Casser un cycle en déplaçant tout dans un seul paquet géant."
---

## Définition

Un cycle apparaît quand **des modules dépendent les uns des autres en boucle**. On ne peut plus les tester ni les comprendre séparément.

## Analogie

Deux personnes qui attendent chacune que l'autre commence.

## En pratique

```text
import com.tngtech.archunit.lang.ArchRule;

import static com.tngtech.archunit.library.dependencies.SlicesRuleDefinition.slices;

class SansCycle {
    static final ArchRule REGLE = slices()
            .matching("com.boutique.(*)..")
            .should().beFreeOfCycles(); // refuse les boucles
}
```

## Pièges courants

- Casser un cycle en déplaçant tout dans un seul paquet géant.
- Masquer un cycle avec un import tardif au lieu de revoir les dépendances.

## À retenir

- Un cycle lie des modules en boucle.
- Une interface peut inverser une dépendance et casser le cycle.
