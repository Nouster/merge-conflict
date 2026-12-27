---
mot: STUB
titre: "Bouchon (stub)"
niveau: 3
voir_aussi: []
docs:
  - titre: "The Java Tutorials – Defining Methods"
    url: https://docs.oracle.com/javase/tutorial/java/javaOO/methods.html
defis:
  - affirmation: "Un stub aide à tester sans le service réel."
    reponse: vrai
    explication: "C'est son but."
    phrase: "Des réponses fixes."
  - affirmation: "Un stub vérifie qu'on l'a appelé."
    reponse: faux
    explication: "C'est le rôle du mock."
    phrase: "Confondre stub et mock, qui vérifie les appels."
---

## Définition

Un stub est **une doublure qui renvoie des réponses préparées**.

## Analogie

Un décor de théâtre : il suffit pour la scène.

## En Java

```java
interface Horloge { long maintenant(); }
class Fixe implements Horloge { public long maintenant() { return 0; } }
```

## Pièges courants

- Confondre stub et mock, qui vérifie les appels.
- Écrire des stubs qui recopient la vraie logique.

## À retenir

- Des réponses fixes.
- Il isole le code testé.
