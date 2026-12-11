---
mot: BOUCHON
titre: Bouchon
niveau: 2
voir_aussi: [STUB, DOUBLURE, ISOLATION]
docs:
  - titre: Martin Fowler – Test Double
    url: https://martinfowler.com/bliki/TestDouble.html
defis:
  - affirmation: "On peut facilement boucher une dépendance déclarée comme classe concrète."
    reponse: faux
    explication: "Il faut une interface."
    phrase: "Faire dépendre le code d'une classe concrète : impossible de la boucher, il faut une interface."
  - affirmation: "Utiliser un bouchon ne dispense pas de tester la vraie dépendance ailleurs."
    reponse: vrai
    explication: "Par un test d'intégration."
    phrase: "La vraie dépendance se teste à part."
---

## Définition

**Bouchon** est le nom français du *stub* : une implémentation simplifiée qui « bouche » une dépendance en renvoyant des réponses fixes. On parle aussi de **simulacre** pour le *mock*. Le plus souvent, un bouchon s'écrit en quelques lignes grâce à une interface.

## Analogie

Un bouchon sur un tuyau en travaux : l'eau ne va plus nulle part, mais le reste de l'installation peut être testé sans inonder la maison.

## En Java

```java
import static org.junit.jupiter.api.Assertions.assertEquals;

import org.junit.jupiter.api.Test;

interface ServiceMeteo {
    double temperature(String ville);
}

class Conseil {
    private final ServiceMeteo meteo;

    Conseil(ServiceMeteo meteo) {
        this.meteo = meteo;
    }

    String tenue(String ville) {
        return meteo.temperature(ville) < 10 ? "manteau" : "t-shirt";
    }
}

class ConseilTest {
    @Test
    void manteauQuandIlFaitFroid() {
        ServiceMeteo bouchon = ville -> 3.0; // pas d'appel réseau : une réponse fixe
        assertEquals("manteau", new Conseil(bouchon).tenue("Lille"));
    }
}
```

## Pièges courants

- Coder un bouchon si compliqué qu'il faudrait le tester lui-même.
- Oublier de tester aussi la vraie implémentation, ailleurs (test d'intégration).
- Faire dépendre le code d'une classe concrète : impossible de la boucher, il faut une interface.

## À retenir

- Bouchon = stub en français.
- Une interface rend le bouchon trivial à écrire.
- La vraie dépendance se teste à part.
