---
mot: COMMANDE
titre: Commande
niveau: 2
voir_aussi: [MEMENTO, OBSERVATEUR, CHAINE]
docs:
  - titre: Refactoring.Guru – Commande
    url: https://refactoring.guru/fr/design-patterns/command
defis:
  - affirmation: "`Runnable` est une commande minimale."
    reponse: vrai
    explication: "Une action devenue objet."
    phrase: "`Runnable` est une commande minimale."
  - affirmation: "Une commande annulable n'a pas besoin de mémoriser l'ancien état."
    reponse: faux
    explication: "Sans lui, impossible d'annuler."
    phrase: "Oublier de stocker ce qu'il faut pour annuler (l'ancien état) au moment de l'exécution."
---

## Définition

La **Commande** transforme une **action en objet**. On peut alors la stocker, la mettre en file d'attente, la journaliser, la **rejouer** ou l'**annuler**. Un bouton, un raccourci clavier et un menu peuvent partager la même commande. En Java, `Runnable` est déjà une forme de commande.

## Analogie

Un bon de commande au restaurant : le serveur note la demande sur un papier, qu'on peut transmettre, mettre en attente ou annuler avant que le cuisinier ne s'en occupe.

## En Java

```java
import java.util.ArrayDeque;
import java.util.Deque;

interface Commande {
    void executer();
    void annuler();
}

class Document {
    final StringBuilder texte = new StringBuilder();
}

class Ecrire implements Commande {
    private final Document doc;
    private final String ajout;

    Ecrire(Document doc, String ajout) { this.doc = doc; this.ajout = ajout; }

    public void executer() { doc.texte.append(ajout); }
    public void annuler() { doc.texte.setLength(doc.texte.length() - ajout.length()); }
}

class Editeur {
    private final Deque<Commande> historique = new ArrayDeque<>();

    void faire(Commande c) {
        c.executer();
        historique.push(c);
    }

    void annuler() {
        if (!historique.isEmpty()) historique.pop().annuler();
    }
}
```

## Pièges courants

- Oublier de stocker ce qu'il faut pour annuler (l'ancien état) au moment de l'exécution.
- Mettre toute la logique métier dans la commande au lieu de la déléguer au récepteur.
- Ne pas vider la pile « rétablir » après une nouvelle action.

## À retenir

- Une action devient un objet.
- Permet file d'attente, journal, annuler / rétablir.
- `Runnable` est une commande minimale.
