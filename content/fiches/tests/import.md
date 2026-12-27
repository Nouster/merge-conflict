---
mot: IMPORT
titre: "Import"
niveau: 1
voir_aussi: [PACKAGE, CLASS, ANNOTATION]
docs:
  - titre: "Java Tutorials – Using Package Members"
    url: https://docs.oracle.com/javase/tutorial/java/package/usepkgs.html
defis:
  - affirmation: "`import static` permet d'écrire `assertEquals` sans préfixe."
    reponse: vrai
    explication: "Il importe un membre statique."
    phrase: "`import static` vise une méthode ou une constante."
  - affirmation: "Un `import` télécharge la bibliothèque manquante."
    reponse: faux
    explication: "La dépendance se déclare dans Maven ou Gradle."
    phrase: "Croire qu'un `import` installe la bibliothèque : la dépendance doit déjà être là."
---

## Définition

`import` permet d'**utiliser par son nom court un élément défini ailleurs**. Un test importe son outil de test et les assertions dont il a besoin.

## Analogie

Ajouter un contact à son téléphone : ensuite, on l'appelle par son prénom.

## En Java

```java
import static org.junit.jupiter.api.Assertions.assertEquals; // import d'une méthode
import org.junit.jupiter.api.Test;

class AdditionTest {
    @Test
    void additionne() {
        assertEquals(4, 2 + 2);
    }
}
```

## Pièges courants

- Importer `org.junit.Test` (JUnit 4) dans un projet JUnit 5.
- Croire qu'un `import` installe la bibliothèque : la dépendance doit déjà être là.

## À retenir

- `import` donne un raccourci de nom.
- `import static` vise une méthode ou une constante.
