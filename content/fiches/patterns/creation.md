---
mot: CREATION
titre: Patrons de création
niveau: 1
voir_aussi: [SINGLETON, FABRIQUE, STRUCTURE, MONTEUR, PROTOTYPE]
docs:
  - titre: Refactoring.Guru – Patrons de création
    url: https://refactoring.guru/fr/design-patterns/creational-patterns
defis:
  - affirmation: "Fabrique et Fabrique abstraite désignent le même patron."
    reponse: faux
    explication: "La Fabrique crée un objet, la Fabrique abstraite une famille cohérente."
    phrase: "Confondre Fabrique (un objet) et Fabrique abstraite (une famille d'objets cohérents)."
  - affirmation: "Pour des objets simples et stables, `new` suffit."
    reponse: vrai
    explication: "Inutile d'ajouter un patron de création."
    phrase: "`new` reste très bien pour les cas simples."
---

## Définition

Les **patrons de création** s'occupent de la façon dont les objets sont **fabriqués**, pour que le code ne dépende pas des classes concrètes. Le GoF en décrit cinq : **Fabrique abstraite**, **Monteur**, **Méthode de fabrique**, **Prototype** et **Singleton**.

## Analogie

Une chaîne de montage automobile : le client choisit un modèle et des options, et l'usine décide comment assembler les pièces.

## En Java

```java
import java.util.List;

interface Bouton { String afficher(); }

// Fabrique abstraite : une famille d'objets cohérents
interface Theme {
    Bouton bouton(String texte);
}

class ThemeSombre implements Theme {
    public Bouton bouton(String texte) { return () -> "[■ " + texte + "]"; }
}

class ThemeClair implements Theme {
    public Bouton bouton(String texte) { return () -> "[□ " + texte + "]"; }
}

class Ecran {
    private final List<Bouton> boutons;

    Ecran(Theme theme) {   // l'écran ne connaît que l'interface Theme
        boutons = List.of(theme.bouton("OK"), theme.bouton("Annuler"));
    }

    String rendu() {
        return String.join(" ", boutons.stream().map(Bouton::afficher).toList());
    }
}

// new Ecran(new ThemeSombre()).rendu();
```

## Pièges courants

- Utiliser un patron de création pour des objets simples et stables : `new` suffit.
- Confondre Fabrique (un objet) et Fabrique abstraite (une famille d'objets cohérents).
- Abuser du Singleton, le plus connu mais le plus risqué.

## À retenir

- Cinq patrons : Fabrique abstraite, Monteur, Méthode de fabrique, Prototype, Singleton.
- Découpler le code de la création des objets.
- `new` reste très bien pour les cas simples.
