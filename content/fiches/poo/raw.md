---
mot: RAW
titre: "Type brut"
niveau: 2
voir_aussi: [GENERICS, LIST]
docs:
  - titre: "The Java Tutorials – The List Interface"
    url: https://docs.oracle.com/javase/tutorial/collections/interfaces/list.html
defis:
  - affirmation: "Un type brut perd la vérification de type."
    reponse: vrai
    explication: "Il accepte tout."
    phrase: "Toujours préciser le type."
  - affirmation: "C'est la forme recommandée."
    reponse: faux
    explication: "Il n'existe que par compatibilité."
    phrase: "Mélanger des objets dans un type brut et obtenir une erreur à la lecture."
---

## Définition

Un type brut est un **type générique utilisé sans argument**, comme `List` seul.

## Analogie

Une boîte sans étiquette : tout peut y entrer.

## En Java

```java
class Exemple {
  void exemple() {
    java.util.List<String> noms = new java.util.ArrayList<>(); // jamais brut
  }
}
```

## Pièges courants

- Mélanger des objets dans un type brut et obtenir une erreur à la lecture.
- Ignorer l'avertissement du compilateur.

## À retenir

- Toujours préciser le type.
- `List<Object>` n'est pas un type brut.
