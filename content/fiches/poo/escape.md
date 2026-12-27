---
mot: ESCAPE
titre: "Fuite de référence (escape)"
niveau: 3
voir_aussi: [THIS, ALIAS]
docs:
  - titre: "The Java Tutorials – What Is an Object?"
    url: https://docs.oracle.com/javase/tutorial/java/concepts/object.html
defis:
  - affirmation: "Publier `this` dans un constructeur expose un objet inachevé."
    reponse: vrai
    explication: "D'autres fils peuvent le voir."
    phrase: "Attendre la fin de la construction."
  - affirmation: "L'escape analysis concerne les exceptions."
    reponse: faux
    explication: "Elle concerne la portée des objets."
    phrase: "Enregistrer `this` dans un constructeur."
---

## Définition

Une référence « s'échappe » quand **un objet est rendu visible avant ou au-delà de sa portée prévue**.

## Analogie

Publier une maison avant que les murs soient finis.

## En Java

```java
class Obs { static Obs dernier; Obs() { dernier = this; } } // this s'échappe
```

## Pièges courants

- Enregistrer `this` dans un constructeur.
- Renvoyer une collection interne.

## À retenir

- Attendre la fin de la construction.
- Copier avant de partager.
