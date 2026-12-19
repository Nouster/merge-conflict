---
mot: INVERSION
titre: Inversion de contrôle
niveau: 1
voir_aussi: [IOC, INJECTION, SPRING]
docs:
  - titre: Martin Fowler – Inversion of Control Containers and the Dependency Injection pattern
    url: https://martinfowler.com/articles/injection.html
defis:
  - affirmation: "L'inversion de contrôle veut dire que les classes s'appellent entre elles dans l'ordre inverse."
    reponse: faux
    explication: "Elle veut dire que le framework prend le contrôle du flux."
    phrase: "Croire que c'est une classe ou un outil : c'est un principe."
  - affirmation: "L'inversion de contrôle explique pourquoi on ne crée pas ses beans soi-même."
    reponse: vrai
    explication: "Le conteneur les crée."
    phrase: "Le framework dirige le flux."
---

## Définition

Avec l'**inversion** de contrôle, le **flux du programme passe de ton code au framework** : il instancie, assemble et appelle. C'est le principe derrière le conteneur Spring.

## Analogie

Au restaurant, tu ne vas pas en cuisine : le serveur apporte le plat. Le contrôle de la livraison a changé de main.

## En Java

```java
@Component
class Alarme { }
// Ton code ne fait jamais `new Alarme()` : c'est le conteneur qui s'en charge.
```

## Pièges courants

- Croire que c'est une classe ou un outil : c'est un principe.
- Le réduire à l'injection : l'appel de ton code par le framework en fait aussi partie.

## À retenir

- Le framework dirige le flux.
- Le conteneur crée et appelle tes objets.
