---
mot: BYTE
titre: "Type byte"
niveau: 1
voir_aussi: [SHORT, INT]
docs:
  - titre: "The Java Tutorials – Primitive Data Types"
    url: https://docs.oracle.com/javase/tutorial/java/nutsandbolts/datatypes.html
defis:
  - affirmation: "Un `byte` est signé en Java."
    reponse: vrai
    explication: "Il va de -128 à 127."
    phrase: "8 bits signés."
  - affirmation: "`byte b = 200;` compile."
    reponse: faux
    explication: "La valeur dépasse la limite."
    phrase: "Croire qu'un `byte` va de 0 à 255."
---

## Définition

`byte` est un **entier signé sur 8 bits**, de -128 à 127, très utilisé pour les données binaires.

## Analogie

Une toute petite boîte : vite pleine.

## En Java

```java
class Exemple {
  void exemple() {
    byte[] donnees = {10, 20, 127};
  }
}
```

## Pièges courants

- Croire qu'un `byte` va de 0 à 255.
- Ajouter 1 à 127 et attendre 128.

## À retenir

- 8 bits signés.
- Parfait pour lire des fichiers.
