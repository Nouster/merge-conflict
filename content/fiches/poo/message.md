---
mot: MESSAGE
titre: "Message d'exception"
niveau: 2
voir_aussi: [EXCEPTION, STACKTRACE]
docs:
  - titre: "The Java Tutorials – What Is an Exception?"
    url: https://docs.oracle.com/javase/tutorial/essential/exceptions/definition.html
defis:
  - affirmation: "Un bon message cite la valeur fautive."
    reponse: vrai
    explication: "Il aide à diagnostiquer."
    phrase: "Dire quoi et avec quelle valeur."
  - affirmation: "Le message remplace la pile d'appels."
    reponse: faux
    explication: "Les deux sont complémentaires."
    phrase: "Un message vague comme « erreur »."
---

## Définition

Le message est le **texte qui décrit une erreur**, lu avec `getMessage()`.

## Analogie

Le mot laissé à côté de l'appareil en panne.

## En Java

```java
class Exemple {
  void exemple() {
    throw new IllegalArgumentException("age negatif : -3");
  }
}
```

## Pièges courants

- Un message vague comme « erreur ».
- Y écrire des données sensibles.

## À retenir

- Dire quoi et avec quelle valeur.
- Il accompagne la pile d'appels.
