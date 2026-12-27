---
mot: CANONICAL
titre: "Constructeur canonique"
niveau: 3
voir_aussi: [RECORD, CONSTRUCTOR]
docs:
  - titre: "The Java Tutorials – Class Members"
    url: https://docs.oracle.com/javase/tutorial/java/javaOO/classvars.html
defis:
  - affirmation: "La forme compacte permet de valider les arguments."
    reponse: vrai
    explication: "C'est son usage."
    phrase: "Généré automatiquement."
  - affirmation: "Un record n'a pas de constructeur."
    reponse: faux
    explication: "Il en a un canonique."
    phrase: "Réaffecter les champs dans la forme compacte."
---

## Définition

Le constructeur canonique d'un `record` **reçoit tous ses composants**, dans l'ordre.

## Analogie

La fiche complète qu'on remplit une fois.

## En Java

```java
record Age(int a) { Age { if (a < 0) throw new IllegalArgumentException(); } }
```

## Pièges courants

- Réaffecter les champs dans la forme compacte.
- Oublier qu'il existe sans qu'on l'écrive.

## À retenir

- Généré automatiquement.
- La forme compacte valide.
