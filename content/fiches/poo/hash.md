---
mot: HASH
titre: "Code de hachage"
niveau: 2
voir_aussi: [HASHCODE, HASHMAP]
docs:
  - titre: "The Java Tutorials – The List Interface"
    url: https://docs.oracle.com/javase/tutorial/collections/interfaces/list.html
defis:
  - affirmation: "Deux objets égaux selon `equals` ont le même hash."
    reponse: vrai
    explication: "C'est le contrat."
    phrase: "Objets égaux, même hash."
  - affirmation: "Un même hash prouve l'égalité."
    reponse: faux
    explication: "Ce peut être une collision."
    phrase: "Supposer que deux objets différents ont forcément des hash différents."
---

## Définition

Un hash est un **entier calculé à partir du contenu** d'un objet, qui oriente vers une case d'une table.

## Analogie

Le numéro de casier calculé à partir du nom.

## En Java

```java
class Exemple {
  void exemple() {
    int h = java.util.Objects.hash("Ada", 36);
  }
}
```

## Pièges courants

- Supposer que deux objets différents ont forcément des hash différents.
- Modifier une clé après l'avoir rangée dans une table.

## À retenir

- Objets égaux, même hash.
- La réciproque est fausse.
