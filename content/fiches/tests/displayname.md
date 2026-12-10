---
mot: DISPLAYNAME
titre: "@DisplayName"
niveau: 1
voir_aussi: [NOMMAGE, RAPPORT]
docs:
  - titre: JUnit 5 – Noms d'affichage
    url: https://junit.org/junit5/docs/current/user-guide/#writing-tests-display-names
defis:
  - affirmation: "`@DisplayName` renomme la méthode Java."
    reponse: faux
    explication: "Il change seulement le titre affiché."
    phrase: "`@DisplayName` change seulement le titre affiché."
  - affirmation: "`@DisplayName` accepte des espaces et des accents."
    reponse: vrai
    explication: "Une vraie phrase."
    phrase: "`@DisplayName` accepte des espaces et des accents."
---

## Définition

`@DisplayName` donne à un test un **titre lisible**, affiché dans l'éditeur et le rapport à la place du nom de la méthode. C'est une phrase, avec espaces et accents.

## Analogie

Le titre d'un chapitre, plus parlant que « chapitre 3 ».

## En Java

```java
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

class PanierTest {
    @Test
    @DisplayName("Un panier vide coûte 0 €")   // titre affiché
    void panierVide() {
        // …
    }
}
```

## Pièges courants

- Mettre un titre qui ne correspond pas à ce que vérifie le test.
- Croire que `@DisplayName` change le nom de la méthode.

## À retenir

- `@DisplayName` change seulement le titre affiché.
- `@DisplayName` accepte des espaces et des accents.
