---
mot: INSTANCIER
titre: Instancier
niveau: 1
voir_aussi: [CONCRET, FABRIQUE, SINGLETON]
docs:
  - titre: Documentation Java – Créer des objets
    url: https://docs.oracle.com/javase/tutorial/java/javaOO/objectcreation.html
defis:
  - affirmation: "Instancier, c'est déclarer une variable."
    reponse: faux
    explication: "Déclarer réserve un nom ; instancier crée l'objet."
    phrase: "Confondre déclarer une variable (`Document d;`) et instancier (`new Pdf()`)."
  - affirmation: "Une fabrique décide à notre place quelle classe instancier."
    reponse: vrai
    explication: "On lui demande un objet, elle choisit."
    phrase: "Une fabrique décide quelle classe instancier."
---

## Définition

**Instancier**, c'est **créer un objet** à partir d'une classe, en général avec `new`. Les patrons de création (Fabrique, Monteur, Singleton…) **contrôlent** comment et quand on instancie.

## Analogie

Tirer une pièce d'un moule : le moule est la classe, chaque pièce est une instance.

## En Java

```java
class Document {
    static Document creer(String type) {
        return switch (type) {
            case "pdf" -> new Pdf();      // c'est ici qu'on instancie
            default -> new Texte();
        };
    }
}
class Pdf extends Document {}
class Texte extends Document {}
```

## Pièges courants

- Confondre déclarer une variable (`Document d;`) et instancier (`new Pdf()`).
- Mettre des `new` de classes concrètes partout dans le code.

## À retenir

- Instancier, c'est créer un objet, en général avec `new`.
- Une fabrique décide quelle classe instancier.
