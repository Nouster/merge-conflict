---
mot: FIRST
titre: Principes FIRST
niveau: 1
voir_aussi: [RAPIDE, UNITAIRE, AUTOMATISER]
docs:
  - titre: Robert C. Martin – Clean Code (chapitre 9, résumé)
    url: https://en.wikipedia.org/wiki/Unit_testing
defis:
  - affirmation: "FIRST est le nom d'un framework de test Java."
    reponse: faux
    explication: "C'est un acronyme des qualités d'un bon test."
    phrase: "FIRST : rapide, indépendant, répétable, auto-vérifié, écrit à temps."
  - affirmation: "Un test « Self-validating » dit lui-même s'il passe ou échoue."
    reponse: vrai
    explication: "Pas besoin de lire la console."
    phrase: "Un test auto-vérifié dit seul s'il passe."
---

## Définition

**FIRST** résume les qualités d'un bon test unitaire : **F**ast (rapide), **I**ndependent (indépendant), **R**epeatable (répétable), **S**elf-validating (il dit seul s'il passe) et **T**imely (écrit au bon moment, avec le code).

## Analogie

Les règles d'or d'une recette réussie : rapide, sans dépendre d'une autre, toujours le même résultat.

## En Java

```java
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.assertEquals;

class TvaTest {
    @Test
    void ttcDeCent() {                   // rapide, indépendant, répétable
        assertEquals(120, 100 * 120 / 100);   // auto-vérifié : une assertion, pas un println
    }
}
```

## Pièges courants

- Vérifier un résultat en le lisant dans la console : le test n'est pas auto-vérifié.
- Écrire les tests longtemps après le code.

## À retenir

- FIRST : rapide, indépendant, répétable, auto-vérifié, écrit à temps.
- Un test auto-vérifié dit seul s'il passe.
