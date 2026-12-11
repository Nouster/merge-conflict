---
mot: MEDIATEUR
titre: Médiateur
niveau: 3
voir_aussi: [OBSERVATEUR, FACADE, CHAINE]
docs:
  - titre: Refactoring.Guru – Médiateur
    url: https://refactoring.guru/fr/design-patterns/mediator
defis:
  - affirmation: "Un médiateur peut grossir jusqu'à devenir une « classe Dieu »."
    reponse: vrai
    explication: "Surveiller sa taille."
    phrase: "Laisser le médiateur grossir jusqu'à devenir une « classe Dieu »."
  - affirmation: "Le médiateur diffuse les événements, comme l'Observateur."
    reponse: faux
    explication: "Le médiateur coordonne, l'observateur diffuse."
    phrase: "Confondre avec l'Observateur : le médiateur coordonne, l'observateur diffuse."
---

## Définition

Le **Médiateur** centralise la communication entre plusieurs objets : au lieu de se connaître tous les uns les autres (un réseau de dépendances), ils ne parlent qu'au médiateur, qui coordonne. Le couplage passe de « chacun avec chacun » à « chacun avec un seul ».

## Analogie

Une tour de contrôle : les avions ne se parlent pas entre eux, ils parlent à la tour, qui décide qui atterrit et qui attend.

## En Java

```java
import java.util.ArrayList;
import java.util.List;

class Salon {
    private final List<Participant> participants = new ArrayList<>();

    void rejoindre(Participant p) {
        participants.add(p);
    }

    void envoyer(Participant auteur, String message) {
        for (Participant p : participants)
            if (p != auteur) p.recevoir(auteur.nom + " : " + message);
    }
}

class Participant {
    final String nom;
    private final Salon salon;

    Participant(String nom, Salon salon) {
        this.nom = nom;
        this.salon = salon;
        salon.rejoindre(this);
    }

    void dire(String message) {
        salon.envoyer(this, message);   // ne connaît que le médiateur
    }

    void recevoir(String message) {
        System.out.println("[" + nom + "] " + message);
    }
}
```

## Pièges courants

- Laisser le médiateur grossir jusqu'à devenir une « classe Dieu ».
- Garder en plus des liens directs entre participants : on perd l'intérêt.
- Confondre avec l'Observateur : le médiateur coordonne, l'observateur diffuse.

## À retenir

- Les objets ne se parlent qu'au médiateur.
- Moins de dépendances croisées.
- Surveiller sa taille.
