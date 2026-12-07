---
mot: IMMUABLE
titre: Objet immuable
niveau: 3
voir_aussi: [FINAL, ENCAPSULATION, ACCESSEUR, CONSTRUCTEUR]
docs:
  - titre: The Java Tutorials – Immutable Objects
    url: https://docs.oracle.com/javase/tutorial/essential/concurrency/immutable.html
  - titre: Java Language Specification – Record Classes
    url: https://docs.oracle.com/javase/specs/jls/se17/html/jls-8.html#jls-8.10
---

## Définition

Un objet **immuable** ne change plus après sa construction : ses attributs reçoivent leur valeur dans le constructeur, puis restent figés. Pour « modifier » un objet immuable, on **crée un nouvel objet**. C'est plus sûr : personne ne peut changer l'objet dans votre dos, même un autre thread.

## Analogie

Un billet de banque : on ne réécrit pas le montant d'un billet de 10 €. Pour avoir 20 €, on prend un autre billet.

## En Java

```java
final class Montant {
    private final long centimes;

    Montant(long centimes) { this.centimes = centimes; }

    long centimes() { return centimes; }

    Montant plus(Montant autre) {
        return new Montant(centimes + autre.centimes); // nouvel objet, l'original ne bouge pas
    }
}

record Point(int x, int y) {} // un record est immuable : attributs final, pas de setter
```

## Pièges courants

- Croire qu'un attribut `final` suffit : `private final List<String> noms` empêche de remplacer la liste, pas d'y ajouter des éléments. Il faut une copie non modifiable (`List.copyOf(noms)`).
- Oublier de déclarer la classe `final` : une classe fille pourrait ajouter un état modifiable.
- Appeler `s.toUpperCase()` sans récupérer le résultat : la String d'origine ne change pas.

## À retenir

- Attributs `private final`, pas de setter, classe `final`.
- « Modifier » = renvoyer un nouvel objet.
- `String`, `Integer`, `LocalDate` et les `record` sont immuables.
