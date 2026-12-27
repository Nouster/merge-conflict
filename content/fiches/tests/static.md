---
mot: STATIC
titre: "Static"
niveau: 1
voir_aussi: [AFTERALL, ANNOTATION, CLASS]
docs:
  - titre: "Javadoc JUnit – BeforeAll"
    url: https://docs.junit.org/current/api/org.junit.jupiter.api/org/junit/jupiter/api/BeforeAll.html
defis:
  - affirmation: "Un champ static mutable crée des dépendances entre tests."
    reponse: vrai
    explication: "Sa valeur survit d'un test à l'autre."
    phrase: "Un champ static mutable crée des dépendances entre tests."
  - affirmation: "Avec le cycle de vie par défaut, `@BeforeAll` accepte sans erreur une méthode d'instance."
    reponse: faux
    explication: "La méthode doit être `static`."
    phrase: "Oublier `static` sur `@BeforeAll` : JUnit signale une erreur de configuration."
---

## Définition

Un membre **static** **appartient à la classe**, pas à un objet en particulier. JUnit 5 l'exige par défaut pour `@BeforeAll`, exécuté avant la création des instances de test.

## Analogie

Le règlement affiché à l'entrée de l'immeuble : un seul pour tous les appartements.

## En Java

```java
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.Test;
class CatalogueTest {
  static int chargements;
  @BeforeAll
  static void charger() { chargements++; } // une fois pour la classe
  @Test void premier() {}
  @Test void second() {}
}
```

## Pièges courants

- Oublier `static` sur `@BeforeAll` : JUnit signale une erreur de configuration.
- Modifier un champ partagé dans un test : les autres en dépendent alors.

## À retenir

- Static = lié à la classe.
- Un champ static mutable crée des dépendances entre tests.
