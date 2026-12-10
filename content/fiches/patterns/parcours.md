---
mot: PARCOURS
titre: Parcours
niveau: 1
voir_aussi: [ITERATEUR, SUIVANT]
docs:
  - titre: Refactoring.Guru – Itérateur
    url: https://refactoring.guru/fr/design-patterns/iterator
defis:
  - affirmation: "Une collection n'a qu'une seule façon d'être parcourue."
    reponse: faux
    explication: "Un arbre se parcourt en largeur, en profondeur…"
    phrase: "Une structure peut avoir plusieurs parcours."
  - affirmation: "L'Itérateur permet de parcourir sans connaître la structure de la collection."
    reponse: vrai
    explication: "Liste, ensemble ou arbre, même code."
    phrase: "L'Itérateur parcourt sans connaître la structure."
---

## Définition

Un **parcours** visite **un à un** les éléments d'une collection. L'Itérateur le rend **uniforme** : on avance de la même façon, que la collection soit une liste, un ensemble ou un arbre.

## Analogie

La visite guidée d'un musée : le guide connaît le chemin, toi tu suis salle après salle.

## En Java

```java
import java.util.Iterator;
import java.util.List;
import java.util.Set;

class Parcours {
    static void afficher(Iterable<String> elements) {   // liste ou ensemble : même code
        for (String e : elements) System.out.println(e);
    }
    static void exemple() {
        afficher(List.of("a", "b"));
        afficher(Set.of("x", "y"));
        Iterator<String> it = List.of("1", "2").iterator();
        while (it.hasNext()) System.out.println(it.next());
    }
}
```

## Pièges courants

- Écrire le parcours en dépendant du type précis de la collection.
- Modifier la collection pendant qu'on la parcourt.

## À retenir

- L'Itérateur parcourt sans connaître la structure.
- Une structure peut avoir plusieurs parcours.
