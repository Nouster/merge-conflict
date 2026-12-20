---
mot: DETECTION
titre: Détection
niveau: 3
voir_aussi: [AUTOCONFIG, CLASSPATH, CONDITIONAL]
docs:
  - titre: Spring Boot – Auto-configuration
    url: https://docs.spring.io/spring-boot/reference/using/auto-configuration.html
defis:
  - affirmation: "Boot configure ce que le développeur a l'intention d'utiliser."
    reponse: faux
    explication: "Il configure ce qui est présent sur le classpath."
    phrase: "Être surpris qu'un jar oublié déclenche un comportement : Boot ne fait que détecter."
  - affirmation: "Ajouter un jar peut suffire à activer une fonctionnalité entière."
    reponse: vrai
    explication: "Boot détecte sa présence."
    phrase: "Boot détecte, il ne devine pas."
---

## Définition

La **détection** est ce que fait Boot au lancement : **repérer ce qui est présent** (classes, beans, propriétés) pour décider quoi configurer. Il lit le classpath, jamais tes intentions.

## Analogie

Un contrôleur qui examine ce qu'il y a dans le coffre pour savoir quoi inspecter.

## En Java

```java
@ConditionalOnClass(DataSource.class)        // détecte la présence de JDBC
@Configuration
class JdbcAuto { }
```

## Pièges courants

- Être surpris qu'un jar oublié déclenche un comportement : Boot ne fait que détecter.
- Croire qu'on peut tout deviner sans le rapport de conditions.

## À retenir

- Boot détecte, il ne devine pas.
- Le classpath décide.
