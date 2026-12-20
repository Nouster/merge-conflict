---
mot: BACKOFF
titre: Back-off
niveau: 3
voir_aussi: [CONDITIONAL, AUTOCONFIG]
docs:
  - titre: Spring Boot – Overriding Auto-configuration
    url: https://docs.spring.io/spring-boot/reference/using/auto-configuration.html#using.auto-configuration.replacing
defis:
  - affirmation: "Une auto-configuration lève une erreur si tu définis toi-même le même bean."
    reponse: faux
    explication: "Elle recule et laisse ton bean."
    phrase: "Déclarer un bean du mauvais type : celui de Boot reste en place."
  - affirmation: "Si tu déclares un `DataSource`, celui de Boot n'est pas créé."
    reponse: vrai
    explication: "L'auto-configuration s'efface."
    phrase: "Ton bean passe avant celui de Boot."
---

## Définition

Le **back-off** (« reculer ») est le **principe qui fait s'effacer l'auto-configuration devant ton bean**. Elle utilise `@ConditionalOnMissingBean` : elle ne crée rien si le type existe déjà.

## Analogie

Un invité poli qui laisse la place quand le propriétaire prend le fauteuil.

## En Java

```java
@Bean
DataSource monDataSource() { return new HikariDataSource(); }   // celui de Boot recule
```

## Pièges courants

- Déclarer un bean du mauvais type : celui de Boot reste en place.
- Croire qu'on peut garder les deux : il n'y a qu'un bean du type voulu.

## À retenir

- Ton bean passe avant celui de Boot.
- Mis en œuvre par `@ConditionalOnMissingBean`.
