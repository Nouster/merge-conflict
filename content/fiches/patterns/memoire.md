---
mot: MEMOIRE
titre: Économie de mémoire
niveau: 2
voir_aussi: [POIDSMOUCHE, PARTAGE, POOL]
docs:
  - titre: Refactoring.Guru – Poids-mouche
    url: https://refactoring.guru/fr/design-patterns/flyweight
defis:
  - affirmation: "Le Poids-mouche rend toujours un programme plus rapide."
    reponse: faux
    explication: "Il économise de la mémoire, parfois au prix d'un peu de calcul."
    phrase: "Le Poids-mouche économise de la mémoire, pas forcément du temps."
  - affirmation: "Le Poids-mouche sépare l'état partagé de l'état propre à chaque usage."
    reponse: vrai
    explication: "La police est partagée, la position est propre à chaque lettre."
    phrase: "L'état partagé est séparé de l'état propre à chaque usage."
---

## Définition

Le Poids-mouche économise la **mémoire** quand on a des **milliers d'objets semblables**. Il sépare l'état **partagé** (la police d'une lettre) de l'état **propre** à chaque usage (sa position), qui est passé en paramètre.

## Analogie

Un jeu de tampons : un seul tampon « A » sert à imprimer tous les A de la page.

## En Java

```java
record Glyphe(char lettre, String police) {          // partagé, créé une fois par lettre
    void dessiner(int x, int y) {                    // état propre passé en paramètre
        System.out.println(lettre + " en " + x + "," + y);
    }
}

class Page {
    static void ecrire(String texte, Glyphe[] glyphes) {
        for (int i = 0; i < texte.length(); i++)
            glyphes[texte.charAt(i)].dessiner(i * 8, 0);
    }
}
```

## Pièges courants

- Mettre l'état propre (la position) dans l'objet partagé.
- Utiliser un Poids-mouche pour dix objets : le gain est nul.

## À retenir

- L'état partagé est séparé de l'état propre à chaque usage.
- Le Poids-mouche économise de la mémoire, pas forcément du temps.
