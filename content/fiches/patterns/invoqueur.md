---
mot: INVOQUEUR
titre: Invoqueur (Commande)
niveau: 2
voir_aussi: [COMMANDE, EXECUTER, RECEVEUR, ECOUTEUR]
docs:
  - titre: Refactoring.Guru – Commande
    url: https://refactoring.guru/fr/design-patterns/command
defis:
  - affirmation: "Il faut un bouton différent pour chaque type d'action."
    reponse: faux
    explication: "Le même bouton accepte n'importe quelle commande."
    phrase: "Le même invoqueur accepte n'importe quelle commande."
  - affirmation: "L'invoqueur peut garder les commandes pour les annuler ensuite."
    reponse: vrai
    explication: "Il les range dans un historique."
    phrase: "L'invoqueur peut garder les commandes pour les annuler."
---

## Définition

L'**invoqueur** est l'objet qui **déclenche** une commande : un bouton, un menu, un raccourci clavier. Il garde une commande et appelle `executer()` au bon moment, **sans savoir ce qu'elle fait**.

## Analogie

Une télécommande programmable : chaque touche lance ce qu'on lui a affecté.

## En Java

```java
interface Commande { void executer(); }

class Bouton {   // l'invoqueur
    private Commande action;
    void affecter(Commande c) { this.action = c; }
    void cliquer() { action.executer(); }   // ne sait pas ce qu'il lance
}

class Demo {
    static void exemple() {
        Bouton b = new Bouton();
        b.affecter(() -> System.out.println("copier"));
        b.cliquer();
    }
}
```

## Pièges courants

- Coder l'action directement dans le bouton : il ne peut plus servir ailleurs.
- Confondre l'invoqueur (qui déclenche) avec le receveur (qui travaille).

## À retenir

- Le même invoqueur accepte n'importe quelle commande.
- L'invoqueur peut garder les commandes pour les annuler.
