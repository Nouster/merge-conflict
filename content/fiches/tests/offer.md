---
mot: OFFER
titre: "Queue.offer"
niveau: 2
voir_aussi: [BOUND, THREAD, POLL, SIZE]
docs:
  - titre: "Javadoc – Queue"
    url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Queue.html
defis:
  - affirmation: "`put` attend qu'une place se libère."
    reponse: vrai
    explication: "C'est la variante bloquante."
    phrase: "Croire que `offer` attend qu'une place se libère : c'est `put` qui bloque."
  - affirmation: "Ignorer le résultat de `offer` est sans risque."
    reponse: faux
    explication: "Un élément refusé serait perdu."
    phrase: "Ignorer le booléen renvoyé et perdre un élément sans le voir."
---

## Définition

`offer` ajoute un élément à une file et **signale un refus par `false`** au lieu de lever une exception. La différence avec `add` apparaît quand la capacité est limitée.

## Analogie

Proposer d'entrer dans un ascenseur plein : on vous dit non, sans déclencher l'alarme.

## En Java

```java
import java.util.concurrent.ArrayBlockingQueue;

class Demo {
    boolean deuxiemeAjout() {
        var file = new ArrayBlockingQueue<String>(1); // capacité 1
        file.offer("a");
        return file.offer("b"); // false : la file est pleine
    }
}
```

## Pièges courants

- Ignorer le booléen renvoyé et perdre un élément sans le voir.
- Croire que `offer` attend qu'une place se libère : c'est `put` qui bloque.

## À retenir

- `offer` renvoie `false`.
- `add` lève une exception, `put` attend.
