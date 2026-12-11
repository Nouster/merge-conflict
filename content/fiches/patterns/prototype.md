---
mot: PROTOTYPE
titre: Prototype
niveau: 2
voir_aussi: [MONTEUR, CREATION, POIDSMOUCHE]
docs:
  - titre: Refactoring.Guru – Prototype
    url: https://refactoring.guru/fr/design-patterns/prototype
defis:
  - affirmation: "En Java, `clone()` est la meilleure façon d'écrire un Prototype."
    reponse: faux
    explication: "On préfère un constructeur de copie."
    phrase: "En Java : constructeur de copie plutôt que `clone()`."
  - affirmation: "Après une copie superficielle, la copie et l'original partagent les mêmes listes."
    reponse: vrai
    explication: "Modifier l'une modifie l'autre."
    phrase: "Faire une copie superficielle : la copie et l'original partagent les mêmes listes."
---

## Définition

Le **Prototype** crée de nouveaux objets en **copiant** un objet existant, déjà configuré, plutôt qu'en partant de zéro. En Java, on évite `clone()` et `Cloneable`, réputés piégeux, au profit d'un **constructeur de copie** ou d'une méthode `copier()`.

## Analogie

Une photocopieuse : on prépare un document modèle une seule fois, puis on en tire autant de copies que nécessaire, qu'on peut ensuite annoter.

## En Java

```java
import java.util.ArrayList;
import java.util.List;

class Personnage {
    final String classe;
    final int vie;
    final List<String> equipement;

    Personnage(String classe, int vie, List<String> equipement) {
        this.classe = classe;
        this.vie = vie;
        this.equipement = new ArrayList<>(equipement);
    }

    // Constructeur de copie : copie profonde de la liste
    Personnage(Personnage modele) {
        this(modele.classe, modele.vie, modele.equipement);
    }
}

class Demo {
    static void lancer() {
        Personnage modele = new Personnage("guerrier", 100, List.of("épée", "bouclier"));
        Personnage p1 = new Personnage(modele);
        p1.equipement.add("potion");   // ne modifie pas le modèle
    }
}
```

## Pièges courants

- Faire une copie superficielle : la copie et l'original partagent les mêmes listes.
- Utiliser `clone()` : exception vérifiée, copie superficielle par défaut, constructeurs ignorés.
- Copier des objets qui contiennent des ressources (connexion, fichier ouvert).

## À retenir

- Créer par copie d'un modèle configuré.
- Copie profonde des objets modifiables.
- En Java : constructeur de copie plutôt que `clone()`.
