---
mot: NESTED
titre: Nested
niveau: 1
voir_aussi: []
docs:
- titre: docs.oracle.com
  url: https://docs.oracle.com/javase/tutorial/java/javaOO/nested.html
defis:
- affirmation: Classe dans une classe.
  reponse: vrai
  explication: Une classe imbriquée est déclarée dans une autre.
  phrase: Classe dans une classe.
- affirmation: 'Bonne idée : oublier static.'
  reponse: faux
  explication: Chaque objet interne garde une référence à l'externe.
  phrase: 'Oublier static : chaque objet interne garde une référence à l''externe.'
---

## Définition

Une classe **imbriquée** est déclarée dans une autre. Elle est statique ou interne.

## Analogie

Un tiroir dans un meuble.

## En Java

```java
class Car {
  static class Engine {} // imbriquée statique
}
```

## Pièges courants

- Oublier static : chaque objet interne garde une référence à l'externe.
- Imbriquer une grosse classe : la sortir dans son fichier.

## À retenir

- Classe dans une classe.
- Préférer static.
