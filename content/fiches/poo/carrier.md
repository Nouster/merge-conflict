---
mot: CARRIER
titre: "Fil porteur"
niveau: 3
voir_aussi: [THREAD]
docs:
  - titre: "The Java Tutorials – Defining Methods"
    url: https://docs.oracle.com/javase/tutorial/java/javaOO/methods.html
defis:
  - affirmation: "Un fil virtuel bloqué libère en général son porteur."
    reponse: vrai
    explication: "C'est leur intérêt."
    phrase: "Peu de porteurs, beaucoup de virtuels."
  - affirmation: "Chaque fil virtuel a son porteur dédié."
    reponse: faux
    explication: "Ils se partagent les porteurs."
    phrase: "Créer un pool de fils virtuels."
---

## Définition

Le fil porteur est **le fil système sur lequel un fil virtuel s'exécute**.

## Analogie

Un bus qui prend et dépose des passagers.

## En Java

```java
class Exemple {
  void exemple() {
    // Java 21 : Thread.ofVirtual().start(tache)
    Thread t = new Thread(() -> {});
    t.start();
  }
}
```

## Pièges courants

- Créer un pool de fils virtuels.
- Bloquer dans du code natif, qui cloue le porteur.

## À retenir

- Peu de porteurs, beaucoup de virtuels.
- Le porteur est libéré pendant l'attente.
