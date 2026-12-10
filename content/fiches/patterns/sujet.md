---
mot: SUJET
titre: Sujet (Observateur)
niveau: 1
voir_aussi: [OBSERVATEUR, ABONNE, NOTIFIER]
docs:
  - titre: Refactoring.Guru – Observateur
    url: https://refactoring.guru/fr/design-patterns/observer
defis:
  - affirmation: "Le sujet doit connaître la classe exacte de chaque abonné."
    reponse: faux
    explication: "Il ne connaît qu'une interface commune."
    phrase: "Le sujet ne connaît qu'une interface d'abonné."
  - affirmation: "Le sujet garde la liste des abonnés et les prévient quand il change."
    reponse: vrai
    explication: "C'est son rôle."
    phrase: "Le sujet garde la liste des abonnés et les prévient."
---

## Définition

Dans l'Observateur, le **sujet** est l'objet **surveillé**. Il garde une **liste d'abonnés** et les **prévient** quand son état change. Il ne connaît d'eux qu'une interface.

## Analogie

Une chaîne vidéo : elle publie, et tous les abonnés reçoivent la notification.

## En Java

```java
import java.util.ArrayList;
import java.util.List;

interface Abonne { void miseAJour(int stock); }

class Stock {   // le sujet
    private final List<Abonne> abonnes = new ArrayList<>();
    private int quantite;
    void ajouter(Abonne a) { abonnes.add(a); }
    void retirer(Abonne a) { abonnes.remove(a); }
    void changer(int q) {
        quantite = q;
        for (Abonne a : abonnes) a.miseAJour(quantite);
    }
}
```

## Pièges courants

- Faire dépendre le sujet des classes concrètes de ses abonnés.
- Oublier de proposer une façon de se désinscrire.

## À retenir

- Le sujet garde la liste des abonnés et les prévient.
- Le sujet ne connaît qu'une interface d'abonné.
