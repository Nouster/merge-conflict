---
mot: THREADLOCAL
titre: "ThreadLocal"
niveau: 3
voir_aussi: ["KAFKA", "SINK"]
docs:
  - titre: "Spring Framework – Task Execution and Scheduling"
    url: https://docs.spring.io/spring-framework/reference/integration/scheduling.html
defis:
  - affirmation: "Dans un pool de threads, une ThreadLocal doit être nettoyée avec remove()."
    reponse: vrai
    explication: "Le fil est réutilisé, donc la valeur resterait sinon."
    phrase: "Une copie par fil"
  - affirmation: "Une ThreadLocal est visible par tous les threads de l'application."
    reponse: faux
    explication: "Chaque fil ne voit que sa propre copie."
    phrase: "Croire que tous les threads la partagent : chacun a sa valeur."
---

## Définition

Variable qui donne à **chaque fil d'exécution sa propre copie** de la valeur.

## Analogie

Comme un casier personnel : chacun a le sien, sans le partager.

## En Java

```java
private static final ThreadLocal<String> ID = new ThreadLocal<>(); // une copie par fil
void demo() { ID.set("req-42"); }
```

## Pièges courants

- Croire que tous les threads la partagent : chacun a sa valeur.
- Oublier `remove()` : dans un pool, le thread garde l'ancienne valeur.

## À retenir

- Une copie par fil
- Appeler remove() dans un pool de threads
