---
mot: WAIT
titre: "wait"
niveau: 3
voir_aussi: [NOTIFY, MONITOR]
docs:
  - titre: "The Java Tutorials – Defining Methods"
    url: https://docs.oracle.com/javase/tutorial/java/javaOO/methods.html
defis:
  - affirmation: "`wait` libère le verrou pendant l'attente."
    reponse: vrai
    explication: "C'est ce qui le distingue de `sleep`."
    phrase: "Toujours dans `synchronized`."
  - affirmation: "`wait` peut s'appeler sans verrou."
    reponse: faux
    explication: "Cela lève `IllegalMonitorStateException`."
    phrase: "Appeler `wait` sans tenir le verrou."
---

## Définition

`wait` **suspend le fil et libère le verrou** jusqu'à un `notify`.

## Analogie

S'asseoir et rendre la clé en attendant qu'on appelle.

## En Java

```java
class Boite {
  private boolean pret;
  synchronized void attendre() throws InterruptedException { while (!pret) wait(); }
}
```

## Pièges courants

- Appeler `wait` sans tenir le verrou.
- Utiliser un `if` au lieu d'un `while`.

## À retenir

- Toujours dans `synchronized`.
- Toujours dans une boucle.
