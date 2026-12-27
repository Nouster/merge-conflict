---
mot: ENCAPSULATION
titre: Encapsulation
niveau: 2
voir_aussi: [PRIVATE, ACCESSEUR, ABSTRACTION, PROTECTED]
docs:
  - titre: The Java Tutorials – What Is an Object? (data encapsulation)
    url: https://docs.oracle.com/javase/tutorial/java/concepts/object.html
  - titre: Wikipédia – Encapsulation (programmation)
    url: https://fr.wikipedia.org/wiki/Encapsulation_(programmation)
defis:
  - affirmation: "Des getters et setters sur tous les attributs privés annulent la protection de l'objet."
    reponse: vrai
    explication: "Les attributs sont privés, mais modifiables de partout."
    phrase: "Des getters et setters partout : on a des attributs privés, mais l'objet n'est plus protégé."
  - affirmation: "L'encapsulation empêche de changer l'intérieur d'une classe sans casser ses utilisateurs."
    reponse: faux
    explication: "Elle permet justement de le changer sans casser l'extérieur."
    phrase: "Permet de changer l'intérieur sans casser l'extérieur."
---

## Définition

L'encapsulation consiste à **cacher l'état interne d'un objet et à n'exposer que les opérations utiles**. Les données sont `private` ; on ne les modifie qu'à travers des méthodes qui garantissent que l'objet reste cohérent. On peut ainsi changer l'implémentation sans casser le code qui utilise la classe.

## Analogie

Un distributeur de billets : on dispose d'un écran et d'un clavier, pas d'un accès direct aux billets. La machine vérifie tout avant de distribuer.

## En Java

```java
import java.util.ArrayList;
import java.util.List;

class Playlist {
    private final List<String> titres = new ArrayList<>();
    private static final int MAX = 100;

    void ajouter(String titre) {
        if (titres.size() >= MAX) throw new IllegalStateException("Playlist pleine");
        if (!titres.contains(titre)) titres.add(titre);
    }

    List<String> titres() {
        return List.copyOf(titres);   // copie non modifiable : l'intérieur reste protégé
    }

    int duree() {
        return titres.size() * 3;     // le calcul peut changer sans impacter les appelants
    }
}
```

## Pièges courants

- Des getters et setters partout : on a des attributs privés, mais l'objet n'est plus protégé.
- Renvoyer une référence vers une liste ou un tableau interne.
- Confondre avec l'abstraction : l'encapsulation protège l'état, l'abstraction choisit ce qu'on montre.

## À retenir

- État `private` + méthodes qui garantissent les règles (invariants).
- « Tell, don't ask » : demander à l'objet de faire, plutôt que lire son état pour décider à sa place.
- Permet de changer l'intérieur sans casser l'extérieur.
