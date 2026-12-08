---
mot: PROFONDE
titre: Copie profonde
niveau: 2
voir_aussi: [PROTOTYPE, COMPOSITE, FABRIQUE]
docs:
  - titre: Refactoring.Guru – Prototype
    url: https://refactoring.guru/fr/design-patterns/prototype
defis:
  - affirmation: "Par défaut, `clone()` fait une copie superficielle."
    reponse: vrai
    explication: "Les objets contenus sont partagés."
    phrase: "Compter sur `clone()` : par défaut, il fait une copie superficielle."
  - affirmation: "Il faut copier en profondeur même les objets immuables."
    reponse: faux
    explication: "Inutile : on peut les partager."
    phrase: "Copier en profondeur des objets immuables : inutile, on peut les partager."
---

## Définition

Une copie **profonde** duplique l'objet **et les objets qu'il contient**. Une copie **superficielle** ne copie que les références : l'original et la copie partagent alors leurs listes et leurs sous-objets. C'est le piège principal du patron **Prototype**.

## Analogie

Photocopier un classeur : la copie superficielle recopie la page de garde et renvoie aux mêmes feuilles ; la profonde photocopie aussi toutes les feuilles.

## En Java

```java
import java.util.ArrayList;
import java.util.List;

class Panier {
    final List<String> articles;
    Panier(List<String> articles) { this.articles = articles; }

    Panier copieSuperficielle() { return new Panier(articles); }                 // même liste
    Panier copieProfonde() { return new Panier(new ArrayList<>(articles)); }     // nouvelle liste
}

class Demo {
    public static void main(String[] args) {
        Panier p = new Panier(new ArrayList<>(List.of("clavier")));
        Panier s = p.copieSuperficielle(), d = p.copieProfonde();
        p.articles.add("souris");
        System.out.println(s.articles.size() + " " + d.articles.size());   // 2 1
    }
}
```

## Pièges courants

- Compter sur `clone()` : par défaut, il fait une copie superficielle.
- Copier en profondeur des objets immuables : inutile, on peut les partager.

## À retenir

- Profonde : les objets contenus sont copiés aussi.
- Superficielle : ils sont partagés.
- Le piège du Prototype.
