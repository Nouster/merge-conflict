---
mot: CLASSES
titre: "ArchUnit : classes()"
niveau: 3
voir_aussi: [ARCHITECTURE, LAYER, RULE, PACKAGE]
docs:
  - titre: "ArchUnit – User Guide"
    url: https://www.archunit.org/userguide/html/000_Index.html
defis:
  - affirmation: "Une règle ArchUnit s'exécute avec les autres tests."
    reponse: vrai
    explication: "C'est un test comme un autre."
    phrase: "Elle s'exécute avec les autres tests."
  - affirmation: "Un filtre qui ne trouve aucune classe protège bien le code."
    reponse: faux
    explication: "La règle ne vérifie alors rien."
    phrase: "Écrire une règle dont le filtre ne trouve rien et croire qu'elle protège le code."
---

## Définition

`classes()` ouvre une règle ArchUnit qui **porte sur un ensemble de classes**. On filtre avec `that()`, puis on impose une condition avec `should()`.

## Analogie

Un règlement d'immeuble : « tous les habitants du rez-de-chaussée doivent… ».

## En pratique

```text
@AnalyzeClasses(packages = "com.shop")
class ArchitectureTest {
    // les services restent dans leur package
    @ArchTest
    static final ArchRule services =
        classes().that().haveSimpleNameEndingWith("Service")
                 .should().resideInAPackage("..service..");
}
```

## Pièges courants

- Écrire une règle dont le filtre ne trouve rien et croire qu'elle protège le code.
- Oublier les deux points de `..service..`, qui désignent tout sous-package.

## À retenir

- Une règle se lit comme une phrase.
- Elle s'exécute avec les autres tests.
