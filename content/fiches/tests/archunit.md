---
mot: ARCHUNIT
titre: ArchUnit
niveau: 3
voir_aussi: [JUNIT, LINT, SONAR]
docs:
  - titre: ArchUnit – User Guide
    url: https://www.archunit.org/userguide/html/000_Index.html
defis:
  - affirmation: "Une règle ArchUnit qui passe prouve toujours que l'architecture est respectée."
    reponse: faux
    explication: "Si elle ne scanne pas les bons paquets, elle ne regarde rien."
    phrase: "Oublier de scanner les bons paquets : la règle passe parce qu'elle ne regarde rien."
  - affirmation: "Avec ArchUnit, l'architecture est vérifiée par un test JUnit."
    reponse: vrai
    explication: "Une couche interdite casse le build."
    phrase: "L'architecture vérifiée par un test JUnit."
---

## Définition

**ArchUnit** est une bibliothèque Java qui **teste l'architecture** avec JUnit : par exemple, « le domaine ne dépend pas de l'infrastructure » ou « les contrôleurs n'appellent pas les dépôts ». Si une classe enfreint la règle, le test échoue.

## Analogie

Un plan d'évacuation affiché au mur, mais avec une alarme : si quelqu'un bloque une sortie, ça sonne tout de suite.

## En pratique

```bash
# Lancer uniquement les tests d'architecture.
# Exemple de règle écrite dans ArchitectureTest.java :
#   noClasses().that().resideInAPackage("..domaine..")
#       .should().dependOnClassesThat().resideInAPackage("..infra..")
mvn test -Dtest=ArchitectureTest
```

## Pièges courants

- Écrire des règles que le code actuel viole déjà partout : on commence par les règles respectées, puis on resserre.
- Oublier de scanner les bons paquets : la règle passe parce qu'elle ne regarde rien.

## À retenir

- L'architecture vérifiée par un test JUnit.
- Une couche interdite casse le build.
