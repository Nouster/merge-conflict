---
mot: PROMISE
titre: Promise
niveau: 1
voir_aussi: []
docs:
- titre: Documentation Promise
  url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/CompletableFuture.html
defis:
- affirmation: Celui qui produit le résultat peut compléter la promise en cas de succès comme d'échec.
  reponse: vrai
  explication: Le producteur écrit le résultat, le consommateur le lit.
  phrase: Le producteur écrit le résultat, le consommateur le lit.
- affirmation: Une promise en échec peut rester sans signalement, l'appelant le devinera.
  reponse: faux
  explication: Appeler completeExceptionally pour que l'appelant n'attende pas sans fin.
  phrase: 'Oublier le chemin d''erreur : appeler completeExceptionally pour que l''appelant n''attende pas sans fin.'
---

## Définition

Une promise est un objet qui **recevra plus tard un résultat ou un échec**, fourni par celui qui fait le travail. Elle sépare la production de la valeur de sa consommation, ce qui évite de bloquer en attendant.

## Analogie

Le biper d'un restaurant, remis tout de suite et qui sonne quand le plat est prêt.

## En Java

```java
import java.util.concurrent.CompletableFuture;

class Demo {
    public static void main(String[] args) {
        CompletableFuture<String> promise = new CompletableFuture<>();
        promise.thenAccept(System.out::println);
        promise.complete("prêt"); // le producteur tient sa promesse
    }
}
```

## Pièges courants

- Oublier le chemin d'erreur : appeler completeExceptionally pour que l'appelant n'attende pas sans fin.
- Croire qu'on peut la compléter deux fois : seul le premier résultat est retenu.

## À retenir

- Le producteur écrit le résultat, le consommateur le lit.
- Une promise se règle une seule fois.
