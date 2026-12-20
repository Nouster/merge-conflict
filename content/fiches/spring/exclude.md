---
mot: EXCLUDE
titre: exclude
niveau: 3
voir_aussi: [AUTOCONFIG, CONDITIONAL, CLASSPATH]
docs:
  - titre: Spring Boot – Disabling Specific Auto-configuration Classes
    url: https://docs.spring.io/spring-boot/reference/using/auto-configuration.html#using.auto-configuration.disabling-specific
defis:
  - affirmation: "Pour désactiver une auto-configuration, on supprime le starter correspondant."
    reponse: faux
    explication: "On peut aussi l'exclure sans toucher aux dépendances."
    phrase: "Exclure une configuration dont d'autres dépendent : le démarrage échoue ailleurs."
  - affirmation: "On peut exclure une auto-configuration depuis `@SpringBootApplication`."
    reponse: vrai
    explication: "Avec l'attribut `exclude`."
    phrase: "Écarte une auto-configuration."
---

## Définition

**`exclude`** **écarte une auto-configuration précise** : `@SpringBootApplication(exclude = DataSourceAutoConfiguration.class)`. Utile quand la bibliothèque est présente mais qu'on n'en veut pas, par exemple dans un test sans base.

## Analogie

Dire au traiteur « tout le menu sauf le dessert ».

## En Java

```java
@SpringBootApplication(exclude = DataSourceAutoConfiguration.class)   // pas de base de données
public class DemoApplication { }
```

## Pièges courants

- Exclure une configuration dont d'autres dépendent : le démarrage échoue ailleurs.
- Oublier de la réactiver en production.

## À retenir

- Écarte une auto-configuration.
- Utile en test.
