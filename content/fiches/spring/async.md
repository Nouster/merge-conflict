---
mot: ASYNC
titre: "@Async"
niveau: 3
voir_aussi: [EXECUTOR, THREAD, PROXY]
docs:
  - titre: Spring Framework – Task Execution and Scheduling
    url: https://docs.spring.io/spring-framework/reference/integration/scheduling.html
defis:
  - affirmation: "`@Async` fonctionne même sans `@EnableAsync`."
    reponse: faux
    explication: "L'annotation reste sans effet tant qu'on ne l'active pas."
    phrase: "Oublier `@EnableAsync` : la méthode tourne dans le thread de l'appelant."
  - affirmation: "Appeler une méthode `@Async` depuis la même classe reste synchrone."
    reponse: vrai
    explication: "L'appel contourne le proxy."
    phrase: "L'appeler depuis la même classe : le proxy est contourné, l'appel reste synchrone."
---

## Définition

**`@Async`** **fait exécuter une méthode dans un autre thread** : l'appelant récupère la main tout de suite. Elle exige `@EnableAsync` et un appel depuis une autre classe, car elle agit par un proxy.

## Analogie

Déposer un colis au guichet : on repart tout de suite, l'envoi se fait en arrière-plan.

## En Java

```java
@Service
class Mails {
    @Async                                 // tourne dans un autre thread
    void envoie(String a) { /* long */ }
}
```

## Pièges courants

- Oublier `@EnableAsync` : la méthode tourne dans le thread de l'appelant.
- L'appeler depuis la même classe : le proxy est contourné, l'appel reste synchrone.

## À retenir

- Autre thread, mais seulement via le proxy.
- À activer avec `@EnableAsync`.
