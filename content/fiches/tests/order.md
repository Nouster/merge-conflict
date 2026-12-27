---
mot: ORDER
titre: "Ordre d'exécution"
niveau: 3
voir_aussi: [SHUFFLE, FLAKY, ISOLATE, INORDER]
docs:
  - titre: "JUnit – User Guide"
    url: https://docs.junit.org/current/user-guide/
defis:
  - affirmation: "Mélanger les tests aide à repérer les dépendances entre eux."
    reponse: vrai
    explication: "Un test dépendant finit par échouer."
    phrase: "Un ordre aléatoire révèle les dépendances cachées."
  - affirmation: "Sans `ORDER BY`, l'ordre des lignes SQL est garanti."
    reponse: faux
    explication: "La base reste libre de le changer."
    phrase: "Supposer qu'une requête SQL sans `ORDER BY` rend toujours les lignes dans la même suite."
---

## Définition

**Order** désigne l'**ordre dans lequel des éléments sont traités**. JUnit permet de fixer celui des méthodes, mais des tests unitaires ne doivent pas en dépendre.

## Analogie

Les numéros au guichet : ils fixent qui passe avant qui.

## En Java

```java
import org.junit.jupiter.api.MethodOrderer;
import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.TestMethodOrder;

@TestMethodOrder(MethodOrderer.OrderAnnotation.class)
class ScenarioTest {
    @Test
    @Order(1) // exécutée en premier
    void creer() {}

    @Test
    @Order(2)
    void relire() {}
}
```

## Pièges courants

- Enchaîner des tests qui se transmettent des données.
- Supposer qu'une requête SQL sans `ORDER BY` rend toujours les lignes dans la même suite.

## À retenir

- Un ordre aléatoire révèle les dépendances cachées.
- Réserver l'ordre imposé aux scénarios d'intégration.
