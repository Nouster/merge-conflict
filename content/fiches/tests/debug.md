---
mot: DEBUG
titre: Débogage
niveau: 1
voir_aussi: [BUG, ECHEC, UNITAIRE]
docs:
  - titre: IntelliJ IDEA – Debug code
    url: https://www.jetbrains.com/help/idea/debugging-code.html
defis:
  - affirmation: "Un débogage se termine par un test qui protège contre le retour du bug."
    reponse: vrai
    explication: "Sinon, on ne sait pas si c'est vraiment corrigé."
    phrase: "Finir par un test qui protège contre le retour du bug."
  - affirmation: "Modifier le code au hasard jusqu'à ce que ça marche est une bonne méthode de débogage."
    reponse: faux
    explication: "Il faut comprendre la cause."
    phrase: "Modifier le code au hasard jusqu'à ce que « ça marche » sans comprendre la cause."
---

## Définition

**Déboguer**, c'est chercher la cause d'un bug et la corriger. On combine : un test qui reproduit le problème, des **points d'arrêt** pour suspendre le programme et inspecter les variables, et l'exécution pas à pas pour suivre le chemin réellement pris.

## Analogie

Une enquête policière : on part du symptôme (le crime), on remonte les indices un à un, et on vérifie chaque hypothèse avant d'accuser.

## En Java

```java
import static org.junit.jupiter.api.Assertions.assertEquals;

import java.util.List;
import org.junit.jupiter.api.Test;

class Stats {
    static int max(List<Integer> valeurs) {
        int max = 0; // bug trouvé en déboguant : faux si toutes les valeurs sont négatives
        for (int v : valeurs) {
            if (v > max) max = v; // point d'arrêt ici : on observe max et v à chaque tour
        }
        return max;
    }
}

class StatsTest {
    @Test
    void reproduitLeBug() {
        // Rouge : obtient 0. Correction : initialiser max avec valeurs.get(0).
        assertEquals(-2, Stats.max(List.of(-5, -2, -9)));
    }
}
```

## Pièges courants

- Modifier le code au hasard jusqu'à ce que « ça marche » sans comprendre la cause.
- Laisser des `System.out.println` de débogage dans le code livré.
- Déboguer sans test qui reproduit le problème : on ne saura pas si c'est vraiment corrigé.

## À retenir

- Reproduire, isoler, comprendre, corriger, vérifier.
- Points d'arrêt et pas à pas plutôt que des `println`.
- Finir par un test qui protège contre le retour du bug.
