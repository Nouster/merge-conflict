---
mot: ANNULER
titre: Annuler (undo)
niveau: 2
voir_aussi: [COMMANDE, MEMENTO, PROTOTYPE]
docs:
  - titre: Refactoring.Guru – Commande
    url: https://refactoring.guru/fr/design-patterns/command
defis:
  - affirmation: "Un historique d'annulation sans limite fait grossir la mémoire sans fin."
    reponse: vrai
    explication: "Il faut le borner."
    phrase: "Un historique sans limite : la mémoire grossit sans fin."
  - affirmation: "Pour annuler, il suffit de garder les actions, pas de savoir les défaire."
    reponse: faux
    explication: "Chaque action doit savoir se défaire exactement."
    phrase: "Chaque action sait se défaire."
---

## Définition

Pour **annuler** une action, on la garde sous forme d'**objet Commande** qui sait s'exécuter **et se défaire**. Un historique (une pile) permet de revenir en arrière action par action ; c'est le mécanisme du Ctrl+Z.

## Analogie

Un ticket de vestiaire : chaque dépôt garde de quoi rendre exactement ce qui a été pris.

## En Java

```java
import java.util.ArrayDeque;
import java.util.Deque;

interface Action { void faire(); void defaire(); }

class Texte {
    final StringBuilder contenu = new StringBuilder();
    final Deque<Action> historique = new ArrayDeque<>();

    void ecrire(String s) {
        Action a = new Action() {
            public void faire() { contenu.append(s); }
            public void defaire() { contenu.setLength(contenu.length() - s.length()); }
        };
        a.faire();
        historique.push(a);
    }
    void annuler() { if (!historique.isEmpty()) historique.pop().defaire(); }
}

class Demo {
    public static void main(String[] args) {
        Texte t = new Texte();
        t.ecrire("Bonjour"); t.ecrire(" !");
        t.annuler();
        System.out.println(t.contenu);   // Bonjour
    }
}
```

## Pièges courants

- Une action qui ne sait pas se défaire exactement : l'annulation laisse des traces.
- Un historique sans limite : la mémoire grossit sans fin.

## À retenir

- Chaque action sait se défaire.
- Une pile d'historique.
- Ctrl+Z = dépiler et défaire.
