---
mot: THREADSAFE
titre: Thread-safe
niveau: 3
voir_aussi: [SYNCHRONIZED, IMMUABLE, ATOMIC, RACE]
docs:
  - titre: Wikipédia – Fonction réentrante et thread-safety
    url: https://en.wikipedia.org/wiki/Thread_safety
defis:
  - affirmation: "`ArrayList` est thread-safe."
    reponse: faux
    explication: "Elle ne l'est pas : on utilise `CopyOnWriteArrayList` ou on synchronise."
    phrase: "Croire qu'une classe thread-safe rend le code qui l'utilise sûr : deux appels successifs peuvent encore se croiser."
  - affirmation: "Un objet immuable est thread-safe."
    reponse: vrai
    explication: "Rien ne change, donc rien ne peut être corrompu."
    phrase: "`StringBuilder` non, `StringBuffer` oui."
---

## Définition

Une classe est **thread-safe** quand elle se comporte **correctement même appelée depuis plusieurs fils** en même temps, sans corruption de données. On y arrive par l'**immuabilité**, les **verrous** ou les **structures concurrentes**.

## Analogie

Un guichet bien organisé : plusieurs clients à la fois, sans mélanger les dossiers.

## En Java

```java
import java.util.Collections;
import java.util.List;
import java.util.ArrayList;
import java.util.concurrent.ConcurrentHashMap;

class Demo {
    List<String> liste = Collections.synchronizedList(new ArrayList<>());
    ConcurrentHashMap<String, Integer> table = new ConcurrentHashMap<>();
}
```

## Pièges courants

- Croire qu'une classe thread-safe rend le code qui l'utilise sûr : deux appels successifs peuvent encore se croiser.
- Tout synchroniser « au cas où » : on perd en performance.

## À retenir

- Immuable, verrouillée ou concurrente.
- `StringBuilder` non, `StringBuffer` oui.
