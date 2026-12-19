---
mot: SERVICE
titre: "@Service"
niveau: 1
voir_aussi: [COMPONENT, CONTROLLER, REPOSITORY, STEREOTYPE]
docs:
  - titre: Spring Framework – Stereotype Annotations
    url: https://docs.spring.io/spring-framework/reference/core/beans/classpath-scanning.html
defis:
  - affirmation: "Un service Spring est un programme séparé qu'on appelle par le réseau."
    reponse: faux
    explication: "C'est une simple classe de l'application."
    phrase: "Le confondre avec un microservice : ici, c'est une classe dans la même application."
  - affirmation: "La logique métier se range dans un service."
    reponse: vrai
    explication: "Entre le contrôleur et l'accès aux données."
    phrase: "Classe de logique métier."
---

## Définition

Un **service** est la classe où vit la **logique métier** : les règles de l'application. Le contrôleur l'appelle, il appelle le repository.

## Analogie

Le comptable d'une entreprise : il applique les règles, il ne reçoit pas les clients et n'ouvre pas le coffre.

## En Java

```java
@Service
class Facturation {
    double ttc(double ht) { return ht * 1.2; }
}
```

## Pièges courants

- Le confondre avec un microservice : ici, c'est une classe dans la même application.
- Y mettre du HTTP : le service ne doit pas connaître les requêtes.

## À retenir

- Classe de logique métier.
- Pas de HTTP, pas de SQL.
