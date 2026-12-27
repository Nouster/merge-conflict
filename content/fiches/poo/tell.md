---
mot: TELL
titre: "Tell, don't ask"
niveau: 3
voir_aussi: [DEMETER]
docs:
  - titre: "The Java Tutorials – What Is an Object?"
    url: https://docs.oracle.com/javase/tutorial/java/concepts/object.html
defis:
  - affirmation: "La règle vit à côté des données."
    reponse: vrai
    explication: "C'est le principe."
    phrase: "L'objet garde ses règles."
  - affirmation: "C'est une règle qui impose des getters partout."
    reponse: faux
    explication: "Il en réduit le besoin."
    phrase: "Lire avec un getter puis écrire avec un setter."
---

## Définition

« Tell, don't ask » : **demander à l'objet d'agir** plutôt que lire ses données pour décider.

## Analogie

Commander un café, sans aller piloter la machine.

## En Java

```java
class Compte { private int s; void retirer(int m) { if (m <= s) s -= m; } }
```

## Pièges courants

- Lire avec un getter puis écrire avec un setter.
- Sortir la logique de l'objet.

## À retenir

- L'objet garde ses règles.
- Moins de getters.
