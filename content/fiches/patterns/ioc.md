---
mot: IOC
titre: Inversion de contrôle (IoC)
niveau: 3
voir_aussi: [HOLLYWOOD, INJECTION, SPRING, INVERSION]
docs:
  - titre: Martin Fowler – Inversion of Control Containers
    url: https://martinfowler.com/articles/injection.html
defis:
  - affirmation: "IoC et injection de dépendances sont deux noms d'une même chose."
    reponse: faux
    explication: "L'injection est une forme d'IoC parmi d'autres."
    phrase: "L'injection de dépendances est une forme d'IoC."
  - affirmation: "Avec l'IoC, c'est le framework qui mène l'exécution."
    reponse: vrai
    explication: "Ton code est appelé."
    phrase: "Avec l'IoC, le framework mène et ton code est appelé."
---

## Définition

L'**IoC** (*Inversion of Control*) : ce n'est plus ton code qui **mène** l'exécution, c'est un **framework** qui l'appelle. L'**injection de dépendances** en est une forme : le conteneur crée les objets et les relie à ta place.

## Analogie

Prendre le train plutôt que conduire : tu ne choisis plus la route, tu montes et on t'emmène.

## En Java

```java
// Sans IoC : la classe crée elle-même ses dépendances
class ServiceA {
    private final Horloge horloge = new HorlogeSysteme();
}

// Avec IoC (injection) : quelqu'un d'autre crée et fournit la dépendance
class ServiceB {
    private final Horloge horloge;
    ServiceB(Horloge horloge) { this.horloge = horloge; }
}

interface Horloge { long maintenant(); }
class HorlogeSysteme implements Horloge { public long maintenant() { return System.currentTimeMillis(); } }
```

## Pièges courants

- Croire que l'IoC exige un framework : passer un objet au constructeur suffit déjà.
- Confondre IoC (qui mène l'exécution) et inversion de dépendance (qui définit l'interface).

## À retenir

- Avec l'IoC, le framework mène et ton code est appelé.
- L'injection de dépendances est une forme d'IoC.
