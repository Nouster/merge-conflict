---
mot: CAUSE
titre: "Cause d'une exception"
niveau: 2
voir_aussi: [EXCEPTION, WRAP, STACKTRACE]
docs:
  - titre: "The Java Tutorials – What Is an Exception?"
    url: https://docs.oracle.com/javase/tutorial/essential/exceptions/definition.html
defis:
  - affirmation: "La pile affiche la cause après « Caused by »."
    reponse: vrai
    explication: "La cause est chaînée."
    phrase: "Toujours transmettre la cause."
  - affirmation: "Envelopper une exception efface toujours l'origine."
    reponse: faux
    explication: "La passer en argument la conserve."
    phrase: "Relancer une nouvelle exception sans la cause."
---

## Définition

La cause est **l'exception d'origine** conservée dans une nouvelle exception.

## Analogie

Un dossier qui garde la lettre qui a tout déclenché.

## En Java

```java
class Lecture {
  void lire() {
    try { Integer.parseInt("x"); }
    catch (NumberFormatException e) { throw new IllegalStateException("config", e); }
  }
}
```

## Pièges courants

- Relancer une nouvelle exception sans la cause.
- Perdre le message d'origine en ne gardant que le type.

## À retenir

- Toujours transmettre la cause.
- `getCause` la retrouve.
