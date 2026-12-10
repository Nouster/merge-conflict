---
mot: RACCOURCI
titre: Raccourci (façade)
niveau: 2
voir_aussi: [FACADE, UNIFIEE, MASQUER]
docs:
  - titre: Refactoring.Guru – Façade
    url: https://refactoring.guru/fr/design-patterns/facade
defis:
  - affirmation: "Une façade empêche d'utiliser les classes du sous-système."
    reponse: faux
    explication: "C'est un raccourci, pas un mur."
    phrase: "C'est un raccourci, pas un mur : le chemin long reste possible."
  - affirmation: "Un raccourci de façade remplace plusieurs appels par un seul."
    reponse: vrai
    explication: "`lecteur.jouer(fichier)` au lieu de six appels."
    phrase: "Un raccourci remplace plusieurs appels par un seul."
---

## Définition

Une façade offre un **raccourci** : **un appel** à la place de plusieurs. Le chemin long reste disponible pour qui a besoin d'une option fine ; la façade couvre les **cas courants**.

## Analogie

Le bouton « mode avion » : un appui coupe Wi-Fi, données et Bluetooth, mais chacun garde son réglage à part.

## En Java

```java
import java.nio.file.Files;
import java.nio.file.Path;
import java.io.IOException;

class Fichiers {
    // Raccourci du JDK : une ligne au lieu d'ouvrir, lire en boucle et fermer
    static String lire(String chemin) throws IOException {
        return Files.readString(Path.of(chemin));
    }
}
```

## Pièges courants

- Croire qu'une façade interdit le chemin long.
- Ajouter à la façade une méthode par cas rare : elle grossit sans fin.

## À retenir

- Un raccourci remplace plusieurs appels par un seul.
- C'est un raccourci, pas un mur : le chemin long reste possible.
