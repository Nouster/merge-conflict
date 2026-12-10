---
mot: ATTENTE
titre: Attente explicite
niveau: 3
voir_aussi: [SLEEP, FLAKY, PLAYWRIGHT]
docs:
  - titre: Playwright – Auto-waiting
    url: https://playwright.dev/docs/actionability
defis:
  - affirmation: "Une pause fixe de trois secondes est aussi fiable qu'une attente explicite."
    reponse: faux
    explication: "Trop courte sur une machine lente, trop longue ailleurs."
    phrase: "Une attente explicite s'arrête dès que la condition est remplie."
  - affirmation: "Une attente explicite s'arrête dès que la condition est remplie."
    reponse: vrai
    explication: "Le test ne perd pas de temps."
    phrase: "Une pause fixe est trop courte ici, trop longue là."
---

## Définition

Une **attente explicite** guette une **condition précise** (un élément visible, une valeur en base) et continue **dès qu'elle est vraie**, avec un délai maximal. Elle remplace les pauses fixes, cause n° 1 des tests instables.

## Analogie

Attendre le bus en regardant arriver le bus, plutôt que partir au bout de 5 minutes pile.

## En Java

```java
import java.time.Duration;
import java.util.function.BooleanSupplier;

class Attendre {
    // Attente explicite : on vérifie la condition souvent, jusqu'à un délai maximal
    static void jusqua(BooleanSupplier condition, Duration max) throws InterruptedException {
        long fin = System.nanoTime() + max.toNanos();
        while (!condition.getAsBoolean()) {
            if (System.nanoTime() > fin) throw new AssertionError("condition jamais remplie");
            Thread.sleep(50);
        }
    }
}
```

## Pièges courants

- Remplacer une attente explicite par une pause fixe « qui marche chez moi ».
- Oublier le délai maximal : le test peut attendre pour toujours.

## À retenir

- Une attente explicite s'arrête dès que la condition est remplie.
- Une pause fixe est trop courte ici, trop longue là.
