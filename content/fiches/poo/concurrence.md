---
mot: CONCURRENCE
titre: Concurrence
niveau: 3
voir_aussi: [THREAD, RACE, SYNCHRONIZED, ATOMIC]
docs:
  - titre: The Java Tutorials – Concurrence
    url: https://docs.oracle.com/javase/tutorial/essential/concurrency/index.html
defis:
  - affirmation: "La concurrence et le parallélisme sont exactement la même chose."
    reponse: faux
    explication: "La concurrence est de gérer plusieurs tâches en même temps ; le parallélisme est de les exécuter vraiment simultanément."
    phrase: "Compter sur l'ordre d'exécution des fils : il change d'un lancement à l'autre."
  - affirmation: "Un programme concurrent peut tourner sur un seul processeur."
    reponse: vrai
    explication: "Les tâches alternent rapidement, sans être simultanées."
    phrase: "Données partagées : protéger ou ne pas partager."
---

## Définition

La **concurrence** est le fait de **faire progresser plusieurs tâches en même temps**, en partageant des ressources. Elle apporte de la **réactivité** et de la **performance**, mais aussi des **bugs** difficiles à reproduire.

## Analogie

Un serveur de restaurant qui s'occupe de plusieurs tables : il alterne, sans jamais être à deux endroits à la fois.

## En Java

```java
class Demo {
    void exemple() {
        Thread a = new Thread(() -> System.out.println("A"));
        Thread b = new Thread(() -> System.out.println("B"));
        a.start();
        b.start();       // l'ordre d'affichage n'est pas garanti
    }
}
```

## Pièges courants

- Compter sur l'ordre d'exécution des fils : il change d'un lancement à l'autre.
- Partager un état modifiable sans protection : `race condition`.

## À retenir

- Tâches qui progressent en même temps.
- Données partagées : protéger ou ne pas partager.
