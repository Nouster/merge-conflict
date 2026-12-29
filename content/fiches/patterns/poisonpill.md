---
mot: POISONPILL
titre: Poison pill
niveau: 3
voir_aussi: []
docs:
- titre: Documentation Poison pill
  url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/BlockingQueue.html
defis:
- affirmation: Avec trois consommateurs sur une même file, on dépose en général trois pilules.
  reponse: vrai
  explication: C'est un signal d'arrêt dans la file.
  phrase: C'est un signal d'arrêt dans la file.
- affirmation: Une seule pilule consommée arrête tous les consommateurs.
  reponse: faux
  explication: En prévoir une par consommateur.
  phrase: 'Envoyer une seule pilule à plusieurs consommateurs : en prévoir une par consommateur.'
---

## Définition

Une poison pill est **un message spécial déposé dans une file pour demander au consommateur de s'arrêter**. Il termine d'abord les messages placés avant, ce qui permet un arrêt propre.

## Analogie

Une pancarte « fermé » placée au bout de la file, servie après les derniers clients.

## En Java

```java
import java.util.concurrent.*;

class Demo {
    public static void main(String[] args) throws InterruptedException {
        var queue = new LinkedBlockingQueue<String>(java.util.List.of("a", "STOP"));
        String m;
        while (!(m = queue.take()).equals("STOP")) System.out.println(m); // arrêt sur la pilule
    }
}
```

## Pièges courants

- Envoyer une seule pilule à plusieurs consommateurs : en prévoir une par consommateur.
- Ajouter des messages après la pilule : la déposer après le dernier travail utile.

## À retenir

- C'est un signal d'arrêt dans la file.
- Une par consommateur en général.
