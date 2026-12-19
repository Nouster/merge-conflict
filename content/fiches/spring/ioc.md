---
mot: IOC
titre: IoC
niveau: 1
voir_aussi: [INVERSION, INJECTION, CONTEXTE]
docs:
  - titre: Spring Framework – The IoC Container
    url: https://docs.spring.io/spring-framework/reference/core/beans/introduction.html
defis:
  - affirmation: "Avec l'IoC, ton code appelle toujours le framework en premier."
    reponse: faux
    explication: "C'est le framework qui appelle ton code."
    phrase: "Le confondre avec l'injection : celle-ci en est une technique, pas le principe."
  - affirmation: "L'injection de dépendances est une forme d'IoC."
    reponse: vrai
    explication: "Le conteneur donne les objets à la classe."
    phrase: "L'injection en est la forme la plus courante."
---

## Définition

L'**IoC** (« inversion of control ») est le principe où **le framework prend la main** : il crée et appelle tes objets, plutôt que ton code ne les crée.

## Analogie

Un casting : tu n'appelles pas le producteur, c'est lui qui t'appelle si tu es retenu.

## En Java

```java
@Component
class Alarme {
    void sonner() { }     // ce n'est pas nous qui la créons : le conteneur le fait
}
```

## Pièges courants

- Le confondre avec l'injection : celle-ci en est une technique, pas le principe.
- Croire que le framework disparaît à l'exécution : il reste le chef d'orchestre.

## À retenir

- Le framework dirige, ton code obéit.
- L'injection en est la forme la plus courante.
