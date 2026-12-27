---
mot: MAVEN
titre: "Maven"
niveau: 1
voir_aussi: [GRADLE, PACKAGE]
docs:
  - titre: "Maven – Getting Started"
    url: https://maven.apache.org/guides/getting-started/
defis:
  - affirmation: "Maven peut ignorer une classe de test mal nommée."
    reponse: vrai
    explication: "Surefire suit des motifs comme `*Test`."
    phrase: "Nommer une classe de test hors convention : Surefire ne la lance pas."
  - affirmation: "`mvn test` lance les tests sans compiler le code."
    reponse: faux
    explication: "La compilation précède les tests."
    phrase: "`mvn test` compile puis lance les tests."
---

## Définition

**Maven** est un outil Java qui **construit le projet à partir du fichier `pom.xml`**. Il télécharge les dépendances et lance les tests avec `mvn test`.

## Analogie

Un chef de chantier : il commande le matériel et suit les étapes dans l'ordre.

## En pratique

```xml
<dependency>
  <groupId>org.junit.jupiter</groupId>
  <artifactId>junit-jupiter</artifactId>
  <version>5.11.4</version>
  <scope>test</scope> <!-- seulement pour les tests -->
</dependency>
```

## Pièges courants

- Oublier `<scope>test</scope>` sur une bibliothèque de test.
- Nommer une classe de test hors convention : Surefire ne la lance pas.

## À retenir

- `pom.xml` décrit le projet.
- `mvn test` compile puis lance les tests.
