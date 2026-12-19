---
mot: COMPONENT
titre: "@Component"
niveau: 1
voir_aussi: [STEREOTYPE, SERVICE, SCAN, BEAN]
docs:
  - titre: Spring Framework – Classpath Scanning
    url: https://docs.spring.io/spring-framework/reference/core/beans/classpath-scanning.html
defis:
  - affirmation: "`@Component` ne s'applique qu'aux interfaces."
    reponse: faux
    explication: "Elle se pose sur une classe concrète."
    phrase: "Poser l'annotation sur une interface : elle doit être sur la classe concrète."
  - affirmation: "`@Service` et `@Controller` reposent sur `@Component`."
    reponse: vrai
    explication: "Ce sont des variantes plus parlantes."
    phrase: "`@Service`, `@Controller` en sont des cas particuliers."
---

## Définition

`@Component` est l'annotation **générique qui déclare une classe comme bean** : le scan la détecte au démarrage et le conteneur la crée.

## Analogie

Un badge « personnel » à l'entrée d'un chantier : sans lui, personne ne te laisse passer.

## En Java

```java
@Component
class Horloge {
    LocalTime heure() { return LocalTime.now(); }
}
```

## Pièges courants

- Poser l'annotation sur une interface : elle doit être sur la classe concrète.
- La mettre hors du paquet scanné : la classe n'est pas détectée.

## À retenir

- Elle déclare un bean.
- `@Service`, `@Controller` en sont des cas particuliers.
