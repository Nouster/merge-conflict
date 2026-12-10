---
mot: EXECUTER
titre: Exécuter (commande)
niveau: 2
voir_aussi: [COMMANDE, INVOQUEUR, RECEVEUR]
docs:
  - titre: Refactoring.Guru – Commande
    url: https://refactoring.guru/fr/design-patterns/command
defis:
  - affirmation: "Pour lancer une commande, l'invoqueur doit connaître son receveur."
    reponse: faux
    explication: "Il appelle seulement `executer()`."
    phrase: "L'invoqueur appelle seulement `executer()`."
  - affirmation: "Une lambda peut servir de commande quand l'interface n'a qu'une méthode."
    reponse: vrai
    explication: "`Runnable` en est l'exemple."
    phrase: "Avec une seule méthode, une lambda peut servir de commande."
---

## Définition

Dans le patron Commande, une action devient un **objet** qui n'expose qu'une méthode, `executer()`. Celui qui la lance n'a **rien d'autre à savoir** : ni ce qu'elle fait, ni sur quel objet elle agit.

## Analogie

Un bon de commande au restaurant : le serveur le transmet en cuisine sans savoir cuisiner le plat.

## En Java

```java
import java.util.List;

interface Commande { void executer(); }

class Lanceur {
    static void toutLancer(List<Commande> commandes) {
        for (Commande c : commandes) c.executer();   // ne sait pas ce que chacune fait
    }
    static void exemple() {
        toutLancer(List.of(
            () -> System.out.println("sauvegarde"),
            () -> System.out.println("impression")));
    }
}
```

## Pièges courants

- Ajouter des méthodes spécifiques à chaque commande : l'invoqueur doit alors les connaître.
- Mettre tout le travail dans la commande au lieu de le confier au receveur.

## À retenir

- L'invoqueur appelle seulement `executer()`.
- Avec une seule méthode, une lambda peut servir de commande.
