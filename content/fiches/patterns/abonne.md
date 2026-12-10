---
mot: ABONNE
titre: Abonné (Observateur)
niveau: 1
voir_aussi: [SUJET, OBSERVATEUR, ECOUTEUR]
docs:
  - titre: Refactoring.Guru – Observateur
    url: https://refactoring.guru/fr/design-patterns/observer
defis:
  - affirmation: "Un abonné oublié dans la liste du sujet est libéré par le ramasse-miettes."
    reponse: faux
    explication: "Le sujet le garde en mémoire tant qu'il est dans sa liste."
    phrase: "Oublier de se désinscrire : le sujet garde l'abonné en mémoire pour toujours."
  - affirmation: "On peut ajouter un nouvel abonné sans modifier le sujet."
    reponse: vrai
    explication: "Il suffit d'implémenter l'interface."
    phrase: "On ajoute un abonné sans modifier le sujet."
---

## Définition

Un **abonné** (ou observateur) s'**inscrit** auprès d'un sujet pour être prévenu de ses changements. Il implémente une interface, comme `miseAJour(...)`.

## Analogie

Un abonné à un journal : il reçoit chaque numéro tant qu'il ne résilie pas.

## En Java

```java
interface Abonne { void miseAJour(int stock); }

class AlerteStockBas implements Abonne {
    public void miseAJour(int stock) {
        if (stock < 5) System.out.println("Stock bas : " + stock);
    }
}

class Tableau implements Abonne {
    public void miseAJour(int stock) { System.out.println("Affichage : " + stock); }
}
```

## Pièges courants

- Oublier de se désinscrire : le sujet garde l'abonné en mémoire pour toujours.
- Faire un travail long dans `miseAJour` : tous les autres abonnés attendent.

## À retenir

- On ajoute un abonné sans modifier le sujet.
- Un abonné se désinscrit quand il n'a plus besoin des nouvelles.
