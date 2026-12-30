---
mot: CONTINUE
titre: "Mot-clé continue"
niveau: 1
voir_aussi: [BREAK, LOOP]
docs:
  - titre: "The Java Tutorials – Branching Statements"
    url: https://docs.oracle.com/javase/tutorial/java/nutsandbolts/branch.html
defis:
  - affirmation: "`continue` ne quitte pas la boucle."
    reponse: vrai
    explication: "Il passe seulement au tour d'après."
    phrase: "`continue` : tour suivant."
  - affirmation: "`continue` termine la boucle."
    reponse: faux
    explication: "C'est le rôle de `break`."
    phrase: "Dans un `while`, sauter l'incrémentation et boucler sans fin."
---

## Définition

`continue` **passe au tour suivant** d'une boucle sans exécuter le reste du tour.

## Analogie

Sauter une chanson sans éteindre le lecteur.

## En Java

```java
class Exemple {
  void exemple() {
    int somme = 0;
    for (int i = 0; i < 5; i++) {
      if (i == 2) continue; // on saute 2
      somme += i;
    }
  }
}
```

## Pièges courants

- Dans un `while`, sauter l'incrémentation et boucler sans fin.
- Confondre `continue` avec `break`, qui quitte la boucle.

## À retenir

- `continue` : tour suivant.
- `break` : sortie de boucle.
