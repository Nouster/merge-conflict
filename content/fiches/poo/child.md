---
mot: CHILD
titre: "Classe enfant"
niveau: 1
voir_aussi: [PARENT, SUBCLASS]
docs:
  - titre: "The Java Tutorials – Inheritance"
    url: https://docs.oracle.com/javase/tutorial/java/IandI/subclasses.html
defis:
  - affirmation: "Un enfant peut ajouter ses propres méthodes."
    reponse: vrai
    explication: "C'est la spécialisation."
    phrase: "Elle utilise `extends`."
  - affirmation: "Les constructeurs du parent sont hérités."
    reponse: faux
    explication: "Ils ne le sont pas : on les appelle avec `super`."
    phrase: "Croire que les constructeurs du parent sont hérités."
---

## Définition

La classe enfant est **celle qui hérite** : elle reçoit les membres de son parent et peut en ajouter.

## Analogie

Un enfant qui reprend le métier familial et y ajoute ses idées.

## En Java

```java
class Employe { }
class Manager extends Employe { } // Manager est l'enfant
```

## Pièges courants

- Croire que les constructeurs du parent sont hérités.
- Créer des lignées très profondes, difficiles à suivre.

## À retenir

- Elle utilise `extends`.
- Elle peut redéfinir des méthodes.
