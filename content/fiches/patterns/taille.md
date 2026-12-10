---
mot: TAILLE
titre: Taille d'un composite
niveau: 2
voir_aussi: [COMPOSITE, RECURSIF, CONTENANT]
docs:
  - titre: Refactoring.Guru – Composite
    url: https://refactoring.guru/fr/design-patterns/composite
defis:
  - affirmation: "Pour connaître la taille d'un dossier, il faut lister tous les fichiers à la main."
    reponse: faux
    explication: "Le dossier additionne la taille de ses enfants."
    phrase: "La taille d'un dossier est la somme de celles de ses enfants."
  - affirmation: "La taille d'un dossier vide vaut zéro."
    reponse: vrai
    explication: "La somme de rien."
    phrase: "La taille d'un dossier vide vaut zéro."
---

## Définition

La **taille** d'un dossier est l'exemple classique du Composite : c'est la **somme** des tailles de ses fichiers et sous-dossiers. Chaque sous-dossier calcule la sienne de la même façon, jusqu'aux fichiers.

## Analogie

Le poids d'un sac à dos : la somme de ce qu'il contient, trousses comprises.

## En Java

```java
import java.util.List;

interface Element { long taille(); }

record Fichier(long octets) implements Element {
    public long taille() { return octets; }
}

record Dossier(List<Element> contenu) implements Element {
    public long taille() {
        return contenu.stream().mapToLong(Element::taille).sum();   // somme des enfants ; 0 si vide
    }
}
```

## Pièges courants

- Calculer la taille dans le client avec des boucles imbriquées et des `instanceof`.
- Oublier le dossier vide : sa taille doit valoir zéro, pas une erreur.

## À retenir

- La taille d'un dossier est la somme de celles de ses enfants.
- La taille d'un dossier vide vaut zéro.
