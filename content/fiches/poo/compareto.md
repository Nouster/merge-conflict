---
mot: COMPARETO
titre: "compareTo"
niveau: 2
voir_aussi: [COMPARABLE, EQUALS]
docs:
  - titre: "The Java Tutorials – The List Interface"
    url: https://docs.oracle.com/javase/tutorial/collections/interfaces/list.html
defis:
  - affirmation: "Zéro signifie égalité d'ordre."
    reponse: vrai
    explication: "Aucun élément ne précède l'autre."
    phrase: "Seul le signe compte."
  - affirmation: "Le résultat vaut toujours -1, 0 ou 1."
    reponse: faux
    explication: "Seul le signe est garanti."
    phrase: "Attendre exactement -1 ou 1."
---

## Définition

`compareTo` renvoie un **nombre négatif, nul ou positif** selon l'ordre des deux objets.

## Analogie

Une balance qui penche d'un côté ou de l'autre.

## En Java

```java
class Exemple {
  void exemple() {
    int r = "a".compareTo("b"); // négatif
  }
}
```

## Pièges courants

- Attendre exactement -1 ou 1.
- Soustraire deux grands entiers pour comparer.

## À retenir

- Seul le signe compte.
- Cohérent avec `equals`.
