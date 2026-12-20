---
mot: STEREOTYPE
titre: Stéréotype
niveau: 1
voir_aussi: [COMPONENT, SERVICE, CONTROLLER, REPOSITORY]
docs:
  - titre: Spring Framework – @Component and Further Stereotype Annotations
    url: https://docs.spring.io/spring-framework/reference/core/beans/classpath-scanning.html
defis:
  - affirmation: "Un stéréotype est un objet que Spring crée en plus du bean."
    reponse: faux
    explication: "C'est une annotation qui dit le rôle d'une classe."
    phrase: "Penser qu'ils font des choses différentes : ils créent tous un bean, le nom aide surtout la lecture."
  - affirmation: "`@Repository` est un stéréotype."
    reponse: vrai
    explication: "Il dit que la classe accède aux données."
    phrase: "Annotation de rôle, qui crée aussi un bean."
---

## Définition

Un **stéréotype** est une **annotation qui indique le rôle d'une classe** : `@Controller`, `@Service`, `@Repository`. Tous déclarent un bean et disent à quelle couche il appartient.

## Analogie

Les badges colorés d'un hôpital : même accès, mais on voit d'un coup qui est médecin, infirmier ou accueil.

## En Java

```java
@Controller class ChatApi { }
@Service    class ChatMetier { }
@Repository class ChatDepot { }
```

## Pièges courants

- Penser qu'ils font des choses différentes : ils créent tous un bean, le nom aide surtout la lecture.
- En inventer : `@Magic` n'existe pas sauf si on la définit.

## À retenir

- Annotation de rôle, qui crée aussi un bean.
- Contrôleur, service, repository.
