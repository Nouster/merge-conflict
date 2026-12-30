---
mot: WRAP
titre: "Envelopper"
niveau: 2
voir_aussi: [CAUSE, EXCEPTION]
docs:
  - titre: "The Java Tutorials – What Is an Exception?"
    url: https://docs.oracle.com/javase/tutorial/essential/exceptions/definition.html
defis:
  - affirmation: "Envelopper une exception peut masquer des détails techniques à l'appelant."
    reponse: vrai
    explication: "On expose un type métier."
    phrase: "On ajoute du contexte."
  - affirmation: "Envelopper supprime la cause."
    reponse: faux
    explication: "La cause se transmet en argument."
    phrase: "Envelopper à chaque couche sans rien ajouter."
---

## Définition

Envelopper, c'est **entourer un objet ou une erreur d'un autre** qui ajoute du contexte.

## Analogie

Un colis autour d'un objet fragile.

## En Java

```java
class Exemple {
  void exemple() {
    try { Integer.parseInt("?"); }
    catch (NumberFormatException e) { throw new IllegalStateException("lecture", e); }
  }
}
```

## Pièges courants

- Envelopper à chaque couche sans rien ajouter.
- Oublier la cause d'origine.

## À retenir

- On ajoute du contexte.
- La cause reste accessible.
