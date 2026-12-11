---
mot: DIMENSION
titre: Dimension de variation
niveau: 2
voir_aussi: [PONT, EXPLOSION, STRATEGIE]
docs:
  - titre: Refactoring.Guru – Pont
    url: https://refactoring.guru/fr/design-patterns/bridge
defis:
  - affirmation: "Le Pont fusionne deux dimensions de variation dans une seule hiérarchie."
    reponse: faux
    explication: "Il les sépare en deux hiérarchies."
    phrase: "Le Pont sépare deux dimensions en deux hiérarchies."
  - affirmation: "Forme et moteur de rendu sont deux dimensions qui varient séparément."
    reponse: vrai
    explication: "On peut ajouter l'une sans toucher l'autre."
    phrase: "Chaque dimension évolue sans toucher l'autre."
---

## Définition

Une **dimension** de variation est un **axe** sur lequel une classe peut changer : la forme, la couleur, la plateforme. Le Pont **sépare** deux dimensions en deux hiérarchies, reliées par un champ, pour que chacune **évolue sans toucher l'autre**.

## Analogie

Une télécommande et une télé : on peut changer de télécommande sans changer de télé, et inversement.

## En Java

```java
interface Rendu { void tracer(String quoi); }                      // dimension 1 : le rendu
class RenduEcran implements Rendu { public void tracer(String q) { System.out.println(q); } }

abstract class Forme {                                            // dimension 2 : la forme
    protected final Rendu rendu;
    Forme(Rendu r) { this.rendu = r; }
    abstract void dessiner();
}
class Carre extends Forme {
    Carre(Rendu r) { super(r); }
    void dessiner() { rendu.tracer("carré"); }   // délègue à l'autre dimension
}
```

## Pièges courants

- Mélanger deux dimensions dans une seule hiérarchie de classes.
- Séparer en Pont deux choses qui ne varient jamais.

## À retenir

- Le Pont sépare deux dimensions en deux hiérarchies.
- Chaque dimension évolue sans toucher l'autre.
