---
mot: COMPOSITION
titre: Composition plutôt qu'héritage
niveau: 2
voir_aussi: [DELEGATION, DECORATEUR, STRATEGIE]
docs:
  - titre: Refactoring.Guru – Patrons de conception
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "Avec la composition, un comportement peut changer à l'exécution."
    reponse: vrai
    explication: "On remplace l'objet contenu."
    phrase: "Comportement changeable à l'exécution."
  - affirmation: "Préférer la composition veut dire ne jamais utiliser l'héritage."
    reponse: faux
    explication: "L'héritage reste adapté à une vraie relation « est un » stable."
    phrase: "Rejeter tout héritage : il reste adapté à une vraie relation « est un » stable."
---

## Définition

« **Préférer la composition à l'héritage** » est un conseil central du Gang of Four. Au lieu d'hériter d'une classe pour réutiliser son code, on **contient** un objet et on lui délègue le travail. La composition se change à l'exécution, ne crée pas de couplage avec les détails du parent et évite les hiérarchies profondes.

## Analogie

Un robot modulaire : on lui visse un bras, des roues ou une caméra selon la mission, au lieu de fabriquer un nouveau robot pour chaque combinaison.

## En Java

```java
interface Deplacement { String bouger(); }
interface Attaque { String frapper(); }

class Marche implements Deplacement { public String bouger() { return "marche"; } }
class Vol implements Deplacement { public String bouger() { return "vole"; } }
class Epee implements Attaque { public String frapper() { return "coup d'épée"; } }

// Composition : le personnage contient ses capacités
class Personnage {
    private Deplacement deplacement;
    private final Attaque attaque;

    Personnage(Deplacement d, Attaque a) {
        deplacement = d;
        attaque = a;
    }

    void equiper(Deplacement d) { deplacement = d; }   // change à l'exécution

    String tour() {
        return deplacement.bouger() + " puis " + attaque.frapper();
    }
}

// Personnage p = new Personnage(new Marche(), new Epee()); p.equiper(new Vol());
```

## Pièges courants

- Rejeter tout héritage : il reste adapté à une vraie relation « est un » stable.
- Composer à l'excès, avec des dizaines de petits objets sans rôle clair.
- Oublier de passer par des interfaces : la composition perd sa souplesse.

## À retenir

- « A un » plutôt que « est un ».
- Comportement changeable à l'exécution.
- Héritage pour les vraies relations « est un » stables.
