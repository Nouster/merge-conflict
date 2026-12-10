---
mot: FILE
titre: File d'attente
niveau: 2
voir_aussi: [COMMANDE, PUBLIER, BUS]
docs:
  - titre: Documentation Java – Queue
    url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Queue.html
defis:
  - affirmation: "Une file d'attente sert le dernier arrivé en premier."
    reponse: faux
    explication: "Le premier arrivé est servi en premier."
    phrase: "Une file sert le premier arrivé en premier."
  - affirmation: "Une commande peut attendre dans une file pour être exécutée plus tard ou ailleurs."
    reponse: vrai
    explication: "C'est un objet : on peut la ranger."
    phrase: "Une commande peut attendre dans une file pour être exécutée plus tard."
---

## Définition

Une **file** d'attente sert les éléments **dans leur ordre d'arrivée** (premier entré, premier sorti). Comme une commande est un objet, on peut la **mettre en file** et l'exécuter plus tard. Entre services, une file de messages (comme RabbitMQ) joue le même rôle.

## Analogie

La file à la boulangerie : premier arrivé, premier servi.

## En Java

```java
import java.util.ArrayDeque;
import java.util.Queue;

class Imprimante {
    private final Queue<Runnable> file = new ArrayDeque<>();

    void ajouter(Runnable travail) { file.add(travail); }   // en fin de file

    void traiter() {
        while (!file.isEmpty()) file.poll().run();   // le plus ancien d'abord
    }
}
```

## Pièges courants

- Confondre file (premier arrivé, premier servi) et pile (dernier arrivé, premier servi).
- Laisser une file grossir sans limite quand le traitement ne suit pas.

## À retenir

- Une file sert le premier arrivé en premier.
- Une commande peut attendre dans une file pour être exécutée plus tard.
