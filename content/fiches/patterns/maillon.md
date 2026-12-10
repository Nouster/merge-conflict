---
mot: MAILLON
titre: Maillon (chaîne de responsabilité)
niveau: 3
voir_aussi: [CHAINE, FILTRE, COMMANDE]
docs:
  - titre: Refactoring.Guru – Chaîne de responsabilité
    url: https://refactoring.guru/fr/design-patterns/chain-of-responsibility
defis:
  - affirmation: "Dans une chaîne de responsabilité, chaque demande est forcément traitée."
    reponse: faux
    explication: "Si aucun maillon ne la prend, elle sort de la chaîne sans traitement."
    phrase: "Oublier le cas où aucun maillon ne traite la demande."
  - affirmation: "Chaque maillon ne connaît que le suivant."
    reponse: vrai
    explication: "Pas toute la chaîne."
    phrase: "Chaque maillon traite la demande ou la passe au suivant."
---

## Définition

Dans une **chaîne de responsabilité**, chaque gestionnaire est un **maillon** : il **traite** la demande s'il le peut, ou la **passe au suivant**. Chaque maillon ne connaît que le suivant, et on peut réordonner la chaîne sans modifier les maillons.

## Analogie

Le support client : le premier niveau répond aux questions simples et transmet les autres au niveau 2.

## En Java

```java
abstract class Maillon {
    private Maillon suivant;
    Maillon puis(Maillon m) { suivant = m; return m; }

    void traiter(int montant) {
        if (peutTraiter(montant)) System.out.println(getClass().getSimpleName() + " valide " + montant);
        else if (suivant != null) suivant.traiter(montant);      // passe au maillon suivant
        else System.out.println("personne ne peut valider " + montant);
    }
    abstract boolean peutTraiter(int montant);
}

class Chef extends Maillon { boolean peutTraiter(int m) { return m <= 1000; } }
class Directeur extends Maillon { boolean peutTraiter(int m) { return m <= 10000; } }
```

## Pièges courants

- Oublier le cas où aucun maillon ne traite la demande.
- Faire dépendre un maillon de la position des autres dans la chaîne.

## À retenir

- Chaque maillon traite la demande ou la passe au suivant.
- On réordonne la chaîne sans modifier les maillons.
