---
mot: GENERIQUE
titre: Types génériques
niveau: 2
voir_aussi: [CLASSE, CAST, INTERFACE]
docs:
  - titre: Tutoriel Java (Oracle) – Generics
    url: https://docs.oracle.com/javase/tutorial/java/generics/index.html
defis:
  - affirmation: "Le type générique est effacé à l'exécution : `new T()` est impossible."
    reponse: vrai
    explication: "Il n'existe qu'à la compilation."
    phrase: "Croire que le type existe à l'exécution : il est effacé, on ne peut pas faire `new T()`."
  - affirmation: "Utiliser `List` sans `<…>` garde les mêmes vérifications qu'avec `List<String>`."
    reponse: faux
    explication: "Le type brut perd toutes les vérifications."
    phrase: "Utiliser le type brut `List` sans `<…>` : on perd toutes les vérifications."
---

## Définition

Un type **générique** est paramétré par un autre type : `List<String>`, `Boite<T>`. Le compilateur vérifie qu'on n'y met que le bon type, sans cast à la lecture.

## Analogie

Une boîte à étiquette « chaussures » : on sait ce qu'on y trouve sans l'ouvrir, et le magasinier refuse d'y ranger autre chose.

## En Java

```java
import java.util.ArrayList;
import java.util.List;

class Boite<T> {                 // T : le type sera choisi à l'usage
    private T contenu;
    void ranger(T objet) { contenu = objet; }
    T sortir() { return contenu; }
}

class Demo {
    public static void main(String[] args) {
        Boite<String> b = new Boite<>();
        b.ranger("clavier");
        String s = b.sortir();   // pas de cast
        List<Integer> notes = new ArrayList<>();
        notes.add(12);           // notes.add("douze") ne compile pas
        System.out.println(s + " " + notes);
    }
}
```

## Pièges courants

- Utiliser le type brut `List` sans `<…>` : on perd toutes les vérifications.
- Croire que le type existe à l'exécution : il est effacé, on ne peut pas faire `new T()`.

## À retenir

- Un type paramétré par un autre.
- Vérifié à la compilation, effacé à l'exécution.
- Plus de cast à la lecture.
