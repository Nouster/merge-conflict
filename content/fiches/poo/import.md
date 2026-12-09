---
mot: "IMPORT"
titre: "import"
niveau: 1
voir_aussi: ["PACKAGE", "CLASSPATH"]
docs:
  - titre: The Java Tutorials – Utiliser les membres d'un package
    url: https://docs.oracle.com/javase/tutorial/java/package/usepkgs.html
defis:
  - affirmation: "Il faut importer `String` pour l'utiliser."
    reponse: faux
    explication: "Les classes de `java.lang` sont importées automatiquement."
    phrase: "Importer `String` ou `Integer` : inutile, `java.lang` est importé automatiquement."
  - affirmation: "`import java.util.List;` permet d'écrire `List` au lieu de `java.util.List`."
    reponse: vrai
    explication: "C'est un raccourci d'écriture."
    phrase: "Un raccourci pour le nom d'une classe."
---

## Définition

`import` permet d'utiliser une classe d'un **autre package** en écrivant seulement son **nom court**. Sans lui, il faudrait écrire le nom complet à chaque fois (`java.util.List`).

## Analogie

Mettre un contact dans ses favoris : on l'appelle par son prénom au lieu de composer tout son numéro.

## En Java

```java
import java.util.List;

class Demo {
    List<String> noms;   // sans import : java.util.List<String> noms;
}
```

## Pièges courants

- Importer `String` ou `Integer` : inutile, `java.lang` est importé automatiquement.
- Croire que `import` charge la classe : il ne sert qu'à écrire son nom plus court.

## À retenir

- Un raccourci pour le nom d'une classe.
- `java.lang` est toujours importé.
