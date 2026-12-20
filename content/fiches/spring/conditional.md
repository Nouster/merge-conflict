---
mot: CONDITIONAL
titre: "@Conditional"
niveau: 3
voir_aussi: [AUTOCONFIG, BACKOFF, CLASSPATH]
docs:
  - titre: Spring Boot – Condition Annotations
    url: https://docs.spring.io/spring-boot/reference/features/developing-auto-configuration.html#features.developing-auto-configuration.condition-annotations
defis:
  - affirmation: "`@ConditionalOnMissingBean` crée le bean seulement si un autre du même type existe déjà."
    reponse: faux
    explication: "Elle le crée seulement s'il manque."
    phrase: "Se tromper de condition : le bean n'apparaît jamais ou apparaît deux fois."
  - affirmation: "`@ConditionalOnClass` active une configuration seulement si une classe est présente."
    reponse: vrai
    explication: "C'est le déclencheur de la plupart des auto-configurations."
    phrase: "Une condition = un bean créé ou non."
---

## Définition

Les annotations **`@Conditional…`** **posent une condition à la création d'un bean** : classe présente (`OnClass`), bean absent (`OnMissingBean`), propriété définie (`OnProperty`). Les auto-configurations en sont faites.

## Analogie

Une règle « si la porte est ouverte, on la laisse ; sinon on en pose une ».

## En Java

```java
@Bean
@ConditionalOnMissingBean            // seulement si tu n'as pas déjà défini le tien
DataSource dataSource() { return new HikariDataSource(); }
```

## Pièges courants

- Se tromper de condition : le bean n'apparaît jamais ou apparaît deux fois.
- Mettre une condition sur ta propre configuration sans test : l'absence du bean se découvre en production.

## À retenir

- Une condition = un bean créé ou non.
- `--debug` liste les conditions remplies.
