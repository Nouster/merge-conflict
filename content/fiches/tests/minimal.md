---
mot: MINIMAL
titre: Exemple minimal
niveau: 1
voir_aussi: [REPRODUCTIBLE, BUG, CAUSE]
docs:
  - titre: Stack Overflow – How to create a Minimal, Reproducible Example
    url: https://stackoverflow.com/help/minimal-reproducible-example
defis:
  - affirmation: "Pour signaler un bug, il faut joindre tout le projet."
    reponse: faux
    explication: "Un exemple minimal se lit en une minute."
    phrase: "Un exemple minimal est le plus petit code qui reproduit le bug."
  - affirmation: "En réduisant l'exemple, on trouve souvent la cause soi-même."
    reponse: vrai
    explication: "Ce qu'on enlève sans faire disparaître le bug n'y est pour rien."
    phrase: "En réduisant l'exemple, on trouve souvent la cause."
---

## Définition

Un exemple **minimal** est le **plus petit code** qui reproduit encore le bug : on enlève tout ce qui n'y est pour rien. Il se lit vite, se partage facilement, et devient souvent le test qui accompagne le correctif.

## Analogie

Chercher quelle ampoule ne marche pas en retirant les autres une à une.

## En Java

```java
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.assertEquals;

class DivisionTest {
    @Test
    void exempleMinimal() {   // tout le reste du programme a été retiré
        assertEquals(2.5, 5 / 2, 0.001);   // échoue : 5 / 2 vaut 2 en division entière
    }
}
```

## Pièges courants

- Envoyer tout le projet pour décrire un bug.
- Retirer trop : l'exemple ne reproduit plus le bug.

## À retenir

- Un exemple minimal est le plus petit code qui reproduit le bug.
- En réduisant l'exemple, on trouve souvent la cause.
