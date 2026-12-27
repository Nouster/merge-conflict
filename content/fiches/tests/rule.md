---
mot: RULE
titre: Règles de test et d'architecture
niveau: 3
voir_aussi: [TEMPDIR, ARCHITECTURE, RULESET, ANNOTATION]
docs:
  - titre: Javadoc – JUnit 4 Rule
    url: https://junit.org/junit4/javadoc/latest/org/junit/Rule.html
defis:
  - affirmation: "En JUnit 5, les extensions remplacent les règles de JUnit 4."
    reponse: vrai
    explication: "Le modèle d'extension a changé."
    phrase: "En JUnit 5, les extensions remplacent les règles."
  - affirmation: "Déclarer une règle ArchUnit suffit à la vérifier."
    reponse: faux
    explication: "Il faut l'exécuter avec `check` ou `@ArchTest`."
    phrase: "Écrire une règle ArchUnit sans jamais l'exécuter contre les classes."
---

## Définition

Une règle JUnit 4 **ajoute un comportement autour de chaque test**, comme créer puis supprimer un dossier. Dans ArchUnit, une règle décrit une contrainte d'architecture à vérifier.

## Analogie

Le règlement d'une salle : appliqué à chaque séance sans le répéter.

## En pratique

```text
import com.tngtech.archunit.lang.ArchRule;

import static com.tngtech.archunit.lang.syntax.ArchRuleDefinition.noClasses;

class Regles {
    static final ArchRule DOMAINE_ISOLE = noClasses() // règle d'architecture
            .that().resideInAPackage("..domaine..")
            .should().dependOnClassesThat().resideInAPackage("..web..");
}
```

## Pièges courants

- Utiliser `@Rule` avec JUnit 5 en croyant qu'elle sera appliquée.
- Écrire une règle ArchUnit sans jamais l'exécuter contre les classes.

## À retenir

- En JUnit 5, les extensions remplacent les règles.
- Une règle ArchUnit doit être vérifiée.
