---
mot: LAYER
titre: Couches d'une architecture
niveau: 3
voir_aussi: [ARCHITECTURE, SERVICE, MODULE, SLICE]
docs:
  - titre: ArchUnit – User Guide
    url: https://www.archunit.org/userguide/html/000_Index.html
defis:
  - affirmation: "Une règle de couches peut être vérifiée par un test."
    reponse: vrai
    explication: "ArchUnit l'exécute comme un test."
    phrase: "ArchUnit les vérifie par des tests."
  - affirmation: "Le web peut contourner le service sans violer une architecture en couches stricte."
    reponse: faux
    explication: "C'est un piège classique."
    phrase: "Laisser le web appeler directement la base en contournant le service."
---

## Définition

Une couche **regroupe le code d'un même niveau de responsabilité**, comme web, service ou données. ArchUnit vérifie dans un test qu'aucune dépendance ne remonte.

## Analogie

Les étages d'un immeuble : l'eau descend, elle ne doit pas remonter par les gaines.

## En pratique

```text
import com.tngtech.archunit.lang.ArchRule;

import static com.tngtech.archunit.library.Architectures.layeredArchitecture;

class Couches {
    static final ArchRule REGLE = layeredArchitecture()
            .consideringAllDependencies()
            .layer("Web").definedBy("..web..") // une couche
            .layer("Service").definedBy("..service..")
            .whereLayer("Web").mayNotBeAccessedByAnyLayer()
            .whereLayer("Service").mayOnlyBeAccessedByLayers("Web");
}
```

## Pièges courants

- Laisser le web appeler directement la base en contournant le service.
- Définir une couche avec un paquet mal orthographié, qui ne contient aucune classe.

## À retenir

- Une couche a une responsabilité et des dépendances autorisées.
- ArchUnit les vérifie par des tests.
