---
mot: ECOUTEUR
titre: Écouteur (listener)
niveau: 1
voir_aussi: [ABONNE, EVENEMENT, OBSERVATEUR]
docs:
  - titre: Documentation Java – Écrire des écouteurs d'événements
    url: https://docs.oracle.com/javase/tutorial/uiswing/events/index.html
defis:
  - affirmation: "Un écouteur Java n'a rien à voir avec l'Observateur."
    reponse: faux
    explication: "C'est l'Observateur, sous le nom de « listener »."
    phrase: "Un écouteur, c'est l'abonné de l'Observateur sous un autre nom."
  - affirmation: "`addActionListener` inscrit un écouteur sur un bouton Swing."
    reponse: vrai
    explication: "Il est appelé à chaque clic."
    phrase: "`addActionListener` inscrit un écouteur sur un bouton Swing."
---

## Définition

Un **écouteur** (*listener*) est le nom courant de l'**abonné** dans les interfaces graphiques et beaucoup de bibliothèques : il **attend** un événement et y réagit.

## Analogie

Un détecteur de fumée : il ne fait rien tant qu'il n'y a pas de fumée.

## En Java

```java
import javax.swing.JButton;

class Fenetre {
    static JButton boutonSauver() {
        JButton bouton = new JButton("Sauver");
        bouton.addActionListener(e -> System.out.println("Sauvegarde !"));   // l'écouteur
        return bouton;
    }
}
```

## Pièges courants

- Faire un long calcul dans un écouteur d'interface : la fenêtre se fige.
- Ajouter le même écouteur deux fois : il réagit deux fois.

## À retenir

- Un écouteur, c'est l'abonné de l'Observateur sous un autre nom.
- `addActionListener` inscrit un écouteur sur un bouton Swing.
