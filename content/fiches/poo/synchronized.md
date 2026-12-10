---
mot: SYNCHRONIZED
titre: synchronized
niveau: 3
voir_aussi: [MONITEUR, VOLATILE, RACE, THREADSAFE]
docs:
  - titre: The Java Tutorials – Méthodes synchronisées
    url: https://docs.oracle.com/javase/tutorial/essential/concurrency/syncmeth.html
defis:
  - affirmation: "`synchronized` rend toujours le code plus rapide."
    reponse: faux
    explication: "Il ralentit : les fils attendent leur tour pour entrer."
    phrase: "Synchroniser trop large : les fils se bloquent mutuellement et le programme ralentit."
  - affirmation: "Un seul fil à la fois peut exécuter un bloc `synchronized` sur le même objet."
    reponse: vrai
    explication: "Les autres attendent la libération du moniteur."
    phrase: "Le plus petit bloc possible."
---

## Définition

**`synchronized`** protège une méthode ou un bloc : **un seul fil à la fois** peut y entrer pour un même verrou (le **moniteur** de l'objet). Il garantit aussi la **visibilité** des modifications.

## Analogie

Une cabine d'essayage : une personne à la fois, les autres font la queue.

## En Java

```java
class Compteur {
    private int valeur;

    synchronized void incrementer() {      // un fil à la fois
        valeur++;
    }

    synchronized int lire() {
        return valeur;
    }
}
```

## Pièges courants

- Synchroniser trop large : les fils se bloquent mutuellement et le programme ralentit.
- Verrouiller des objets dans deux ordres différents : interblocage (*deadlock*).

## À retenir

- Exclusion mutuelle sur le moniteur.
- Le plus petit bloc possible.
