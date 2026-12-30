---
mot: DEPENDSON
titre: "@DependsOn"
niveau: 3
voir_aussi: ["BEANS", "ADVISOR"]
docs:
  - titre: "Spring Boot – Auto-configuration"
    url: https://docs.spring.io/spring-boot/reference/using/auto-configuration.html
defis:
  - affirmation: "@DependsOn fixe l'ordre de création de deux beans."
    reponse: vrai
    explication: "Il n'y a pas d'injection, seulement un ordre."
    phrase: "Elle fixe seulement l'ordre de création"
  - affirmation: "@DependsOn injecte automatiquement le bean désigné."
    reponse: faux
    explication: "Il n'injecte rien, il impose seulement l'ordre."
    phrase: "Croire qu'elle injecte un bean : elle fixe seulement l'ordre de création."
---

## Définition

Annotation qui impose qu'un **bean soit créé avant** celui qui la porte, sans l'injecter. Elle ne sert qu'à fixer un ordre d'initialisation.

## Analogie

Une consigne de montage : monter la base avant de poser le toit.

## En Java

```java
@Component
@DependsOn("cacheInit") // crée cacheInit avant ce bean
public class Service {
}
```

## Pièges courants

- Croire qu'elle injecte un bean : elle fixe seulement l'ordre de création.
- L'utiliser à la place de `@Autowired` : une vraie dépendance s'injecte.

## À retenir

- Elle fixe seulement l'ordre de création
- Préférer une injection quand une dépendance existe
