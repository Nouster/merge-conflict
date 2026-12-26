---
mot: "NEXT"
titre: "Suivant"
niveau: 2
voir_aussi: ["POOL", "PROXIED", "UNIFORM"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Appeler `next` après la fin lève `NoSuchElementException`."
    reponse: vrai
    explication: "Il n'y a plus rien."
    phrase: "`next` avance."
  - affirmation: "`next` ne change pas la position."
    reponse: faux
    explication: "Il avance."
    phrase: "L'appeler sans vérifier `hasNext`."
---

## Définition

`next` **renvoie l'élément suivant** d'un itérateur et avance.

## Analogie

Tourner la page.

## En Java

```java
class Walk {
    void run(java.util.Iterator<String> it) {
        while (it.hasNext()) it.next();   // avance d'un cran
    }
}
```

## Pièges courants

- L'appeler sans vérifier `hasNext`.
- L'appeler deux fois pour un élément.

## À retenir

- `next` avance.
- `hasNext` observe.
