---
mot: MONITEUR
titre: Moniteur
niveau: 3
voir_aussi: [SYNCHRONIZED, THREAD, VOLATILE, RACE]
docs:
  - titre: The Java Tutorials – Verrous intrinsèques
    url: https://docs.oracle.com/javase/tutorial/essential/concurrency/locksync.html
defis:
  - affirmation: "Seuls certains objets Java ont un moniteur."
    reponse: faux
    explication: "Chaque objet en possède un : `synchronized` s'appuie dessus."
    phrase: "Utiliser `if` à la place de `while` autour de `wait()` : réveils parasites possibles."
  - affirmation: "`wait()` et `notify()` se font dans un bloc `synchronized`."
    reponse: vrai
    explication: "Sinon `IllegalMonitorStateException`."
    phrase: "`wait` dans une boucle `while`."
---

## Définition

Le **moniteur** est le **verrou intégré à chaque objet** Java. `synchronized` le prend à l'entrée et le rend à la sortie ; `wait()` et `notify()` s'en servent pour **faire attendre ou réveiller** des fils.

## Analogie

La clé de la salle de réunion : celui qui l'a entre, les autres patientent.

## En Java

```java
class File {
    private boolean pret;

    synchronized void attendre() throws InterruptedException {
        while (!pret) wait();        // libère le moniteur et attend
    }

    synchronized void signaler() {
        pret = true;
        notifyAll();                 // réveille les fils qui attendent
    }
}
```

## Pièges courants

- Utiliser `if` à la place de `while` autour de `wait()` : réveils parasites possibles.
- Appeler `wait()` sans tenir le moniteur : exception.

## À retenir

- Un moniteur par objet.
- `wait` dans une boucle `while`.
