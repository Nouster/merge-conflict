---
mot: HIERARCHY
titre: Hiérarchie de classes
niveau: 1
voir_aussi: []
docs:
- titre: Documentation Hiérarchie de classes
  url: https://docs.oracle.com/javase/tutorial/java/IandI/subclasses.html
defis:
- affirmation: Une classe fille doit pouvoir être vue comme une version de sa classe mère.
  reponse: vrai
  explication: Chaque héritage doit traduire une relation « est un ».
  phrase: Chaque héritage doit traduire une relation « est un ».
- affirmation: Hériter est conseillé dès qu'on veut récupérer une méthode, même sans lien logique.
  reponse: faux
  explication: Préférer la composition sans lien « est un ».
  phrase: 'Hériter seulement pour récupérer du code : préférer la composition sans lien « est un ».'
---

## Définition

Organisation en **arbre des classes, de la plus générale aux plus précises**. Chaque fille reçoit les membres hérités de ses ancêtres.

## Analogie

La classification du vivant : animal, puis mammifère, puis chat.

## En Java

```java
class Vehicule { int roues; }
class Voiture extends Vehicule {} // un cran plus bas
class Taxi extends Voiture {}
```

## Pièges courants

- Hériter seulement pour récupérer du code : préférer la composition sans lien « est un ».
- Empiler de nombreux niveaux : garder l'arbre peu profond.

## À retenir

- Chaque héritage doit traduire une relation « est un ».
- Object est la racine en Java.
