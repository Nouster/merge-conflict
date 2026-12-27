---
mot: FOR
titre: "Boucle for"
niveau: 1
voir_aussi: [LOOP, COUNTER, BREAK]
docs:
  - titre: "The Java Tutorials – The for Statement"
    url: https://docs.oracle.com/javase/tutorial/java/nutsandbolts/for.html
defis:
  - affirmation: "La condition est testée avant chaque tour."
    reponse: vrai
    explication: "Même avant le premier."
    phrase: "Idéale quand le nombre de tours est connu."
  - affirmation: "Une boucle `for` s'exécute toujours au moins une fois."
    reponse: faux
    explication: "Si la condition est fausse d'entrée, aucun tour."
    phrase: "Se tromper d'un tour avec `<` ou `<=`."
---

## Définition

La boucle `for` **répète un bloc** avec, sur une ligne, l'initialisation, la condition et la mise à jour.

## Analogie

Compter ses pompes : départ à 0, objectif, une de plus à chaque fois.

## En Java

```java
class Exemple {
  void exemple() {
    int somme = 0;
    for (int i = 1; i <= 3; i++) { // 1, 2, 3
      somme += i;
    }
  }
}
```

## Pièges courants

- Se tromper d'un tour avec `<` ou `<=`.
- Modifier le compteur à l'intérieur du corps.

## À retenir

- Idéale quand le nombre de tours est connu.
- `for-each` parcourt sans index.
