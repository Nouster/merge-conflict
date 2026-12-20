---
mot: IMPORT
titre: Import
niveau: 2
voir_aussi: [CONFIGURATION, BEAN, SCAN]
docs:
  - titre: Spring Framework – Composing Java-based Configurations
    url: https://docs.spring.io/spring-framework/reference/core/beans/java/composing-configuration-classes.html
defis:
  - affirmation: "`@Import` sert à importer une classe Java comme en Java (`import java.util.*`)."
    reponse: faux
    explication: "Elle ajoute les beans d'une autre configuration au contexte."
    phrase: "La confondre avec l'`import` Java qui ne sert qu'à nommer une classe."
  - affirmation: "`@Import` rattache à une configuration les déclarations d'une autre."
    reponse: vrai
    explication: "C'est son rôle."
    phrase: "Elle compose des configurations."
---

## Définition

`@Import` **rattache d'autres classes de configuration** à la configuration courante. On découpe ainsi un grand fichier de beans en plusieurs, ou on active une fonctionnalité.

## Analogie

Un classeur principal qui contient un onglet renvoyant vers un autre classeur.

## En Java

```java
@Configuration
@Import(SecuriteConfig.class)    // ajoute ses beans
class AppConfig { }
```

## Pièges courants

- La confondre avec l'`import` Java qui ne sert qu'à nommer une classe.
- Importer deux fois la même configuration sans le voir : des beans en double.

## À retenir

- Elle compose des configurations.
- Ce n'est pas l'`import` du langage.
