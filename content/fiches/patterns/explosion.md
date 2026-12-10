---
mot: EXPLOSION
titre: Explosion de sous-classes
niveau: 2
voir_aussi: [PONT, DIMENSION, DECORATEUR]
docs:
  - titre: Refactoring.Guru – Pont
    url: https://refactoring.guru/fr/design-patterns/bridge
defis:
  - affirmation: "Avec 3 formes et 4 couleurs, l'héritage seul demande 7 classes."
    reponse: faux
    explication: "Il en demande 12, une par combinaison."
    phrase: "Une classe par combinaison mène à l'explosion des sous-classes."
  - affirmation: "Le Pont remplace la multiplication des sous-classes par une addition."
    reponse: vrai
    explication: "3 + 4 classes au lieu de 3 × 4."
    phrase: "Le Pont remplace la multiplication des sous-classes par une addition."
---

## Définition

L'**explosion** de sous-classes arrive quand on crée **une classe par combinaison** de variantes : 3 formes × 4 couleurs = 12 classes, et chaque nouvelle couleur en ajoute 3. Le **Pont** et le **Décorateur** l'évitent en **combinant des objets** au lieu d'hériter.

## Analogie

Un menu qui imprimerait une ligne par combinaison de pizza et de boisson, au lieu de deux listes.

## En Java

```java
// Explosion : CercleRouge, CercleBleu, CarreRouge, CarreBleu… une classe par combinaison.
// Avec un Pont : deux hiérarchies indépendantes, combinées à la création.
interface Couleur { String nom(); }
record Rouge() implements Couleur { public String nom() { return "rouge"; } }

abstract class Forme {
    protected final Couleur couleur;          // le pont vers l'autre dimension
    Forme(Couleur c) { this.couleur = c; }
}
class Cercle extends Forme { Cercle(Couleur c) { super(c); } }
// new Cercle(new Rouge()) : 2 + 2 classes au lieu de 2 × 2
```

## Pièges courants

- Ajouter une sous-classe pour chaque nouvelle combinaison.
- Ne voir le problème qu'au dixième ajout, quand tout est à refaire.

## À retenir

- Une classe par combinaison mène à l'explosion des sous-classes.
- Le Pont remplace la multiplication des sous-classes par une addition.
