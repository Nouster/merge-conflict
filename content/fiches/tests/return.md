---
mot: RETURN
titre: "Instruction return"
niveau: 1
voir_aussi: [METHOD, VALUE, OUTPUT, RESULT]
docs:
  - titre: "MDN – return"
    url: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/return
defis:
  - affirmation: "`return` met fin à l'exécution de la méthode."
    reponse: vrai
    explication: "Rien ne s'exécute après."
    phrase: "Écrire du code après un `return` : il ne s'exécute jamais."
  - affirmation: "Afficher une valeur revient à la renvoyer."
    reponse: faux
    explication: "Seul `return` la donne à l'appelant."
    phrase: "Afficher n'est pas renvoyer."
---

## Définition

`return` **termine la méthode** et peut **renvoyer une valeur** à celui qui l'a appelée. C'est souvent cette valeur qu'un test compare au résultat attendu.

## Analogie

Le serveur quitte la cuisine avec le plat commandé.

## En Java

```java
class Calcul {
    static int doubler(int n) {
        return n * 2; // renvoie le résultat
    }
}
```

## Pièges courants

- Écrire du code après un `return` : il ne s'exécute jamais.
- Confondre renvoyer une valeur et l'afficher.

## À retenir

- `return` renvoie un résultat à l'appelant.
- Afficher n'est pas renvoyer.
