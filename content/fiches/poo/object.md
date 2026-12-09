---
mot: "OBJECT"
titre: "Object"
niveau: 1
voir_aussi: ["SUPERCLASSE", "HERITAGE", "CLASSE"]
docs:
  - titre: The Java Tutorials – La classe Object
    url: https://docs.oracle.com/javase/tutorial/java/IandI/objectclass.html
defis:
  - affirmation: "Une classe écrite sans `extends` n'a aucune superclasse."
    reponse: faux
    explication: "Elle hérite automatiquement de `Object`."
    phrase: "Croire qu'une classe sans `extends` n'a pas de mère : elle hérite d'`Object`."
  - affirmation: "Toute classe Java hérite de `Object`, directement ou non."
    reponse: vrai
    explication: "C'est la racine de la hiérarchie."
    phrase: "La racine de toutes les classes."
---

## Définition

`Object` est la **classe racine** de Java : toutes les classes en descendent, même celles qui ne le disent pas. Elle fournit les méthodes communes `equals`, `hashCode` et `toString`.

## Analogie

L'ancêtre commun de toute une famille : même sans l'avoir connu, tous en portent une trace.

## En Java

```java
class Chat { }

class Demo {
    void exemple() {
        Object o = new Chat();        // un Chat est un Object
        String texte = o.toString();  // méthode héritée d'Object
    }
}
```

## Pièges courants

- Croire qu'une classe sans `extends` n'a pas de mère : elle hérite d'`Object`.
- Ne pas redéfinir `toString` : l'affichage par défaut est peu parlant (`Chat@1b6d3586`).

## À retenir

- La racine de toutes les classes.
- Elle offre `equals`, `hashCode` et `toString`.
