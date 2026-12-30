---
mot: ITERABLE
titre: Iterable
niveau: 1
voir_aussi: []
docs:
- titre: Documentation Iterable
  url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Iterable.html
defis:
- affirmation: Un objet qui implémente Iterable peut être parcouru par un for-each.
  reponse: vrai
  explication: Son unique méthode abstraite est iterator().
  phrase: Son unique méthode abstraite est iterator().
- affirmation: Iterable et Iterator désignent la même interface, qui avance élément par élément.
  reponse: faux
  explication: L'un fournit un parcours, l'autre avance élément par élément.
  phrase: 'Confondre avec Iterator : l''un fournit un parcours, l''autre avance élément par élément.'
---

## Définition

Interface Java qui **fournit un itérateur, donc permet le for-each**. Elle laisse parcourir un objet sans connaître sa structure interne.

## Analogie

Une visite guidée : on suit le guide pièce après pièce sans connaître le plan du bâtiment.

## En Java

```java
import java.util.*;
class Equipe implements Iterable<String> { // autorise le for-each
    private final List<String> noms = List.of("Ada", "Alan");
    public Iterator<String> iterator() {
        return noms.iterator();
    }
}
```

## Pièges courants

- Confondre avec Iterator : l'un fournit un parcours, l'autre avance élément par élément.
- Renvoyer le même itérateur à chaque appel : il faut en créer un neuf.

## À retenir

- Son unique méthode abstraite est iterator().
- Chaque appel doit donner un parcours neuf.
