---
mot: "PORTEE"
titre: "Portée"
niveau: 1
voir_aussi: ["VARIABLE", "BOUCLE", "ATTRIBUT"]
docs:
  - titre: The Java Tutorials – Variables
    url: https://docs.oracle.com/javase/tutorial/java/nutsandbolts/variables.html
defis:
  - affirmation: "Une variable déclarée dans une boucle `for` existe encore après elle."
    reponse: faux
    explication: "Elle disparaît à la fin du bloc."
    phrase: "Utiliser une variable hors du bloc où elle est déclarée : le compilateur dit qu'elle est introuvable."
  - affirmation: "Une variable locale n'existe que dans le bloc où elle est déclarée."
    reponse: vrai
    explication: "Entre ses accolades."
    phrase: "Où le nom est connu."
---

## Définition

La **portée** d'une variable est la **zone du code où elle existe** : un bloc `{ }`, une méthode, une classe. En dehors, son nom est inconnu.

## Analogie

Une pièce avec une porte : ce qui est dans la pièce n'est pas visible depuis le couloir.

## En Java

```java
class Demo {
    void exemple() {
        for (int i = 0; i < 3; i++) {
            int carre = i * i;   // visible seulement dans la boucle
        }
        // i et carre n'existent plus ici
    }
}
```

## Pièges courants

- Utiliser une variable hors du bloc où elle est déclarée : le compilateur dit qu'elle est introuvable.
- Redéclarer une variable locale déjà visible : Java le refuse.

## À retenir

- Où le nom est connu.
- Un bloc `{ }`, une méthode ou une classe.
