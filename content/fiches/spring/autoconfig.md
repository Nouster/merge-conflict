---
mot: AUTOCONFIG
titre: Auto-configuration
niveau: 3
voir_aussi: [CONDITIONAL, STARTER, DEBUG]
docs:
  - titre: Spring Boot – Auto-configuration
    url: https://docs.spring.io/spring-boot/reference/using/auto-configuration.html
defis:
  - affirmation: "L'auto-configuration impose ses beans même si tu en déclares toi-même."
    reponse: faux
    explication: "Elle s'efface devant ton propre bean."
    phrase: "Croire qu'elle est magique : chaque choix a une condition, visible avec `--debug`."
  - affirmation: "Ajouter une bibliothèque au classpath peut déclencher une auto-configuration."
    reponse: vrai
    explication: "Elle réagit à ce qui est présent."
    phrase: "Beans créés d'après le contenu du classpath."
---

## Définition

L'**auto-configuration** **crée seule les beans dont l'application a besoin** d'après les bibliothèques présentes et les propriétés. Elle s'active avec `@SpringBootApplication` et s'efface dès qu'on déclare le bean soi-même.

## Analogie

Un assistant qui range la maison d'après ce qu'il trouve dans les cartons, et laisse ton rangement intact si tu l'as déjà fait.

## En Java

```java
@SpringBootApplication              // contient @EnableAutoConfiguration
public class DemoApplication {
    public static void main(String[] args) { SpringApplication.run(DemoApplication.class, args); }
}
```

## Pièges courants

- Croire qu'elle est magique : chaque choix a une condition, visible avec `--debug`.
- Ajouter un starter « au cas où » : il déclenche des beans dont on n'a pas besoin.

## À retenir

- Beans créés d'après le contenu du classpath.
- S'efface devant ta propre configuration.
