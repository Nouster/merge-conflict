---
mot: ELSE
titre: "Mot-clé else"
niveau: 1
voir_aussi: []
docs:
  - titre: "The Java Tutorials – The if-then Statements"
    url: https://docs.oracle.com/javase/tutorial/java/nutsandbolts/if.html
defis:
  - affirmation: "`else` s'exécute quand la condition est fausse."
    reponse: vrai
    explication: "C'est sa définition."
    phrase: "`else` couvre tous les autres cas."
  - affirmation: "`else` peut s'écrire seul, sans `if`."
    reponse: faux
    explication: "Il dépend toujours d'un `if`."
    phrase: "Sans accolades, croire que `else` suit le `if` le plus éloigné."
---

## Définition

`else` introduit **le chemin pris quand la condition du `if` est fausse**.

## Analogie

Un aiguillage : si le train ne va pas à gauche, il va à droite.

## En Java

```java
class Exemple {
  void exemple() {
    int age = 15;
    if (age >= 18) {
      age = 18;
    } else {
      age = 0; // sinon
    }
  }
}
```

## Pièges courants

- Sans accolades, croire que `else` suit le `if` le plus éloigné.
- Imbriquer des `else` à répétition au lieu de sortir tôt.

## À retenir

- `else` couvre tous les autres cas.
- `else if` enchaîne les tests.
