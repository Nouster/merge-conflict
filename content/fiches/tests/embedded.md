---
mot: EMBEDDED
titre: Composants embarqués dans les tests
niveau: 3
voir_aussi: [CONTAINERS, BROKER, DATABASE, INTEGRATION]
docs:
  - titre: Spring for Apache Kafka – Testing
    url: https://docs.spring.io/spring-kafka/reference/testing.html
defis:
  - affirmation: "Un composant embarqué évite d'installer un serveur externe."
    reponse: vrai
    explication: "Il vit dans la JVM du test."
    phrase: "Embarqué : aucun serveur externe à installer."
  - affirmation: "Une base H2 se comporte exactement comme PostgreSQL."
    reponse: faux
    explication: "Les dialectes SQL diffèrent."
    phrase: "Croire qu'une base H2 se comporte exactement comme PostgreSQL."
---

## Définition

Un composant embarqué **tourne dans le processus du test**, sans serveur à installer. Base en mémoire ou broker de test démarrent vite et disparaissent avec la JVM.

## Analogie

Une cuisine de camping : pratique et toujours disponible, mais ce n'est pas celle du restaurant.

## En pratique

```text
import org.springframework.jdbc.datasource.embedded.EmbeddedDatabase;
import org.springframework.jdbc.datasource.embedded.EmbeddedDatabaseBuilder;
import org.springframework.jdbc.datasource.embedded.EmbeddedDatabaseType;

class BaseDeTest {
    EmbeddedDatabase demarrer() {
        return new EmbeddedDatabaseBuilder()
                .setType(EmbeddedDatabaseType.H2) // base dans la JVM
                .addScript("schema.sql")
                .build();
    }
}
```

## Pièges courants

- Croire qu'une base H2 se comporte exactement comme PostgreSQL.
- Partager la même base entre tests sans remettre les données à zéro.

## À retenir

- Embarqué : aucun serveur externe à installer.
- Pour le comportement réel, préférer un conteneur avec le même produit qu'en production.
