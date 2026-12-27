---
mot: SOLID
titre: "SOLID"
niveau: 3
voir_aussi: [OPEN]
docs:
  - titre: "The Java Tutorials – Inheritance"
    url: https://docs.oracle.com/javase/tutorial/java/IandI/subclasses.html
defis:
  - affirmation: "SOLID contient le principe de Liskov."
    reponse: vrai
    explication: "C'est la lettre L."
    phrase: "Cinq principes, pas des lois."
  - affirmation: "SOLID impose une méthode par classe."
    reponse: faux
    explication: "La responsabilité unique est autre chose."
    phrase: "Appliquer les cinq principes partout sans besoin."
---

## Définition

SOLID regroupe **cinq principes de conception** : responsabilité unique, ouvert/fermé, Liskov, ségrégation, inversion.

## Analogie

Cinq règles de bon sens pour un atelier bien rangé.

## En Java

```java
interface Envoi { void envoyer(String m); }
class Alerte { private final Envoi e; Alerte(Envoi e) { this.e = e; } }
```

## Pièges courants

- Appliquer les cinq principes partout sans besoin.
- Confondre le S et l'idée d'une seule méthode par classe.

## À retenir

- Cinq principes, pas des lois.
- Ils visent le changement facile.
