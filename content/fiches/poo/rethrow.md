---
mot: RETHROW
titre: "Relancer"
niveau: 2
voir_aussi: [THROW, CATCH]
docs:
  - titre: "The Java Tutorials – What Is an Exception?"
    url: https://docs.oracle.com/javase/tutorial/essential/exceptions/definition.html
defis:
  - affirmation: "Relancer le même objet conserve sa pile d'appels."
    reponse: vrai
    explication: "La trace vient de sa création."
    phrase: "`throw e;` garde la pile."
  - affirmation: "Un `catch` empêche de relancer."
    reponse: faux
    explication: "On peut toujours relancer."
    phrase: "Journaliser puis relancer à tous les niveaux."
---

## Définition

Relancer, c'est **lancer à nouveau une exception attrapée**, après un traitement.

## Analogie

Transmettre le dossier au service supérieur.

## En Java

```java
class Exemple {
  void exemple() {
    try { Integer.parseInt("?"); }
    catch (NumberFormatException e) { System.err.println("journal"); throw e; }
  }
}
```

## Pièges courants

- Journaliser puis relancer à tous les niveaux.
- Créer une nouvelle exception sans cause.

## À retenir

- `throw e;` garde la pile.
- Ne relancer que si l'on ne sait pas traiter.
