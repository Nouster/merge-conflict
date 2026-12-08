---
mot: MEMENTO
titre: Memento
niveau: 3
voir_aussi: [COMMANDE, ETAT, PROTOTYPE]
docs:
  - titre: Refactoring.Guru – Mémento
    url: https://refactoring.guru/fr/design-patterns/memento
defis:
  - affirmation: "Le code extérieur peut modifier un memento."
    reponse: faux
    explication: "Le memento est immuable et opaque."
    phrase: "Le memento est immuable et opaque."
  - affirmation: "Sauvegarder des objets modifiables par référence fait changer la sauvegarde avec l'objet."
    reponse: vrai
    explication: "Il faut copier l'état."
    phrase: "Sauvegarder des objets modifiables par référence : la sauvegarde change avec l'objet."
---

## Définition

Le **Memento** capture l'**état** d'un objet pour pouvoir le **restaurer** plus tard, sans exposer ses détails internes. L'objet crée lui-même son memento (une sauvegarde opaque) et sait se restaurer à partir de celui-ci. Un historique garde la pile des mementos : c'est la base du « annuler ».

## Analogie

Une sauvegarde de jeu vidéo : on enregistre avant le boss, et si ça tourne mal, on recharge exactement le même état.

## En Java

```java
import java.util.ArrayDeque;
import java.util.Deque;

class Editeur {
    private String texte = "";
    private int curseur;

    // Memento : un record immuable, détails internes non exposés en écriture
    record Sauvegarde(String texte, int curseur) { }

    void taper(String s) {
        texte = texte.substring(0, curseur) + s + texte.substring(curseur);
        curseur += s.length();
    }

    Sauvegarde sauvegarder() { return new Sauvegarde(texte, curseur); }

    void restaurer(Sauvegarde s) {
        texte = s.texte();
        curseur = s.curseur();
    }

    String texte() { return texte; }
}

class Historique {
    private final Deque<Editeur.Sauvegarde> pile = new ArrayDeque<>();
    void avant(Editeur e) { pile.push(e.sauvegarder()); }
    void annuler(Editeur e) { if (!pile.isEmpty()) e.restaurer(pile.pop()); }
}
```

## Pièges courants

- Sauvegarder des objets modifiables par référence : la sauvegarde change avec l'objet.
- Garder un historique illimité de gros objets : la mémoire explose.
- Laisser le code extérieur modifier le memento.

## À retenir

- Capturer l'état, restaurer plus tard.
- Le memento est immuable et opaque.
- Limiter la taille de l'historique.
