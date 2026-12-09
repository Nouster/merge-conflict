---
mot: "SOUSCLASSE"
titre: "Sous-classe"
niveau: 1
voir_aussi: ["SUPERCLASSE", "HERITAGE", "MEMBRE"]
docs:
  - titre: The Java Tutorials – Héritage
    url: https://docs.oracle.com/javase/tutorial/java/IandI/subclasses.html
defis:
  - affirmation: "Une sous-classe peut utiliser directement les membres `private` de sa mère."
    reponse: faux
    explication: "Elle n'y a pas accès ; seuls les membres visibles se retrouvent."
    phrase: "Croire qu'elle peut lire les attributs `private` de sa mère : il lui faut un accesseur ou `protected`."
  - affirmation: "Une sous-classe peut ajouter ses propres méthodes."
    reponse: vrai
    explication: "En plus de celles qu'elle reçoit."
    phrase: "Elle ne voit pas les membres `private` de sa mère."
---

## Définition

Une **sous-classe** est une **classe fille** : elle hérite des membres visibles de sa superclasse et peut en **ajouter** ou en **redéfinir**.

## Analogie

Un enfant qui reçoit les traits de ses parents et développe aussi les siens.

## En Java

```java
class Animal {
    void manger() { }
}

class Chien extends Animal {   // Chien : sous-classe
    void aboyer() { }          // ajoute une méthode
}
```

## Pièges courants

- Croire qu'elle peut lire les attributs `private` de sa mère : il lui faut un accesseur ou `protected`.
- Hériter pour réutiliser du code seulement : l'héritage exprime « est un », pas « utilise ».

## À retenir

- La classe fille, qui hérite et peut compléter.
- Elle ne voit pas les membres `private` de sa mère.
