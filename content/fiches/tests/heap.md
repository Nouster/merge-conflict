---
mot: HEAP
titre: "Heap (tas)"
niveau: 2
voir_aussi: [MEMORY, STACK, GRADLE]
docs:
  - titre: "Javadoc – OutOfMemoryError"
    url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/OutOfMemoryError.html
defis:
  - affirmation: "En Java, les objets sont alloués dans le heap."
    reponse: vrai
    explication: "La pile ne garde que les références et les valeurs locales."
    phrase: "Les objets vivent dans le heap."
  - affirmation: "Un `StackOverflowError` signale que le heap est plein."
    reponse: faux
    explication: "Il vient de la pile, souvent à cause d'une récursion sans fin."
    phrase: "Confondre `OutOfMemoryError` du heap avec `StackOverflowError` de la pile."
---

## Définition

Le **heap** est la zone mémoire où la JVM **place les objets**, libérée par le ramasse-miettes. Il se distingue de la pile, qui porte les appels et les variables locales de chaque thread.

## Analogie

Un grand entrepôt commun : on y dépose des cartons, et le gardien jette ceux que plus personne ne réclame.

## En Java

```java
class Tas {
    public static void main(String[] args) {
        long maximum = Runtime.getRuntime().maxMemory(); // taille maximale du heap
        System.out.println(maximum / (1024 * 1024) + " Mo");
    }
}
```

## Pièges courants

- Augmenter `-Xmx` sans chercher la fuite qui remplit la mémoire.
- Confondre `OutOfMemoryError` du heap avec `StackOverflowError` de la pile.

## À retenir

- Les objets vivent dans le heap.
- `-Xmx` fixe sa taille maximale.
