---
mot: SYSTEM
titre: "La classe System"
niveau: 3
voir_aussi: [CONSOLE, PRINTLN, PROPERTIES]
docs:
  - titre: "Java API – System"
    url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/System.html
defis:
  - affirmation: "Une propriété système modifiée par un test reste visible des tests suivants dans la même JVM."
    reponse: vrai
    explication: "Sauf si on la restaure."
    phrase: "Modifier une propriété système sans la restaurer : un autre test en hérite."
  - affirmation: "Chaque test JUnit reçoit sa propre copie des propriétés système."
    reponse: faux
    explication: "La JVM les partage."
    phrase: "`System` est un état global de la JVM."
---

## Définition

`System` donne accès à **l'environnement de la JVM** : flux de sortie, propriétés, variables d'environnement, horloge. Comme c'est un état global, un test qui le modifie doit le restaurer.

## Analogie

Le tableau électrique d'un immeuble : tout le monde y est branché, on remet le disjoncteur en place après.

## En Java

```java
import static org.junit.jupiter.api.Assertions.assertEquals;

import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;

class ConfigTest {
    @AfterEach
    void nettoyer() { System.clearProperty("env"); }

    @Test
    void litLaPropriete() {
        System.setProperty("env", "ci");   // état partagé par toute la JVM
        assertEquals("ci", System.getProperty("env"));
    }
}
```

## Pièges courants

- Modifier une propriété système sans la restaurer : un autre test en hérite.
- Vérifier un comportement en lisant des `println` à l'œil au lieu d'écrire une assertion.

## À retenir

- `System` est un état global de la JVM.
- On restaure ce qu'un test modifie.
