---
mot: ONBEAN
titre: "@ConditionalOnBean"
niveau: 3
voir_aussi: ["MISSING", "DELAY"]
docs:
  - titre: "Spring Boot – Actuator"
    url: https://docs.spring.io/spring-boot/reference/actuator/index.html
defis:
  - affirmation: "@ConditionalOnBean active le bean si un autre bean existe."
    reponse: vrai
    explication: "La présence du bean requis est testée au démarrage."
    phrase: "Elle dépend d'un bean existant"
  - affirmation: "@ConditionalOnBean vérifie seulement la présence d'une classe."
    reponse: faux
    explication: "Elle teste la présence d'un bean, pas d'une classe."
    phrase: "La confondre avec `@ConditionalOnClass` : elle cherche un bean, pas une classe."
---

## Définition

Condition qui n'active un bean que si **un autre bean** du type attendu existe déjà. Elle est fiable surtout dans une auto-configuration, après les beans de l'utilisateur.

## Analogie

Une prise supplémentaire, installée seulement si la prise principale existe.

## En Java

```java
@Bean
@ConditionalOnBean(DataSource.class) // activé seulement si une source existe
public JdbcTemplate jdbc(DataSource source) {
    return new JdbcTemplate(source);
}
```

## Pièges courants

- La confondre avec `@ConditionalOnClass` : elle cherche un bean, pas une classe.
- L'utiliser hors d'une auto-configuration : le bean cherché n'est peut-être pas encore déclaré.

## À retenir

- Elle dépend d'un bean existant
- Préférer @ConditionalOnMissingBean pour un défaut
