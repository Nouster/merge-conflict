---
mot: SWALLOW
titre: "Avaler une exception"
niveau: 3
voir_aussi: [CATCH, EXCEPTION]
docs:
  - titre: "The Java Tutorials – What Is an Exception?"
    url: https://docs.oracle.com/javase/tutorial/essential/exceptions/definition.html
defis:
  - affirmation: "Un `catch` vide masque une panne."
    reponse: vrai
    explication: "L'erreur est perdue."
    phrase: "Toujours journaliser ou relancer."
  - affirmation: "Un `catch` vide répare l'erreur."
    reponse: faux
    explication: "Il la cache seulement."
    phrase: "Écrire un `catch` vide."
---

## Définition

Avaler une exception, c'est **l'attraper sans rien faire** : l'erreur disparaît.

## Analogie

Jeter une alerte à la poubelle sans la lire.

## En Java

```java
class Exemple {
  void exemple() {
    try { Integer.parseInt("x"); } catch (NumberFormatException e) { System.err.println(e); } // au moins signaler
  }
}
```

## Pièges courants

- Écrire un `catch` vide.
- Attraper `Exception` pour faire taire le compilateur.

## À retenir

- Toujours journaliser ou relancer.
- Au minimum commenter la raison.
