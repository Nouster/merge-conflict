---
mot: POIDSMOUCHE
titre: Poids-mouche
niveau: 2
voir_aussi: [PROTOTYPE, FABRIQUE, COMPOSITE]
docs:
  - titre: Refactoring.Guru – Poids-mouche
    url: https://refactoring.guru/fr/design-patterns/flyweight
defis:
  - affirmation: "Comparer deux `Integer` avec `==` est toujours fiable."
    reponse: faux
    explication: "Vrai jusqu'à 127, faux au-delà : utiliser `equals()`."
    phrase: "Comparer des `Integer` avec `==` : vrai jusqu'à 127, faux au-delà."
  - affirmation: "Les objets partagés d'un Poids-mouche doivent être immuables."
    reponse: vrai
    explication: "Sinon, en modifier un les modifie tous."
    phrase: "Les objets partagés doivent être immuables."
---

## Définition

Le **Poids-mouche** (*flyweight*) économise la mémoire en **partageant** les objets identiques. On sépare l'état **intrinsèque** (commun, immuable, partagé) de l'état **extrinsèque** (propre à chaque usage, passé en paramètre). Une fabrique renvoie toujours le même objet pour la même valeur. `Integer.valueOf(...)` met ainsi en cache les entiers de -128 à 127.

## Analogie

Les arbres d'une forêt dans un jeu vidéo : le modèle 3D d'un chêne est chargé une seule fois, puis affiché des milliers de fois à des positions différentes.

## En Java

```java
import java.util.HashMap;
import java.util.Map;

// État intrinsèque, immuable et partagé
record Essence(String nom, String couleur) { }

final class Essences {
    private static final Map<String, Essence> cache = new HashMap<>();
    private Essences() { }

    static Essence de(String nom, String couleur) {
        return cache.computeIfAbsent(nom + couleur, k -> new Essence(nom, couleur));
    }
}

// État extrinsèque : propre à chaque arbre
record Arbre(int x, int y, Essence essence) { }

class Demo {
    static void lancer() {
        Essence chene = Essences.de("chêne", "vert");
        Arbre a = new Arbre(1, 2, chene);
        Arbre b = new Arbre(5, 9, Essences.de("chêne", "vert"));
        System.out.println(a.essence() == b.essence()); // true : un seul objet partagé
    }
}
```

## Pièges courants

- Partager des objets modifiables : modifier l'un modifie tous les autres.
- Comparer des `Integer` avec `==` : vrai jusqu'à 127, faux au-delà.
- L'appliquer sans mesurer : le gain n'existe qu'avec un très grand nombre d'objets.

## À retenir

- Partager l'état commun, passer l'état variable en paramètre.
- Les objets partagés doivent être immuables.
- Toujours `equals()`, jamais `==`, pour comparer des objets.
