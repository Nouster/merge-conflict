---
mot: STACKTRACE
titre: "Trace de la pile"
niveau: 1
voir_aussi: [STACK, CAUSE, ERROR, DEBUG]
docs:
  - titre: "Java Tutorials – Exceptions"
    url: https://docs.oracle.com/javase/tutorial/essential/exceptions/
defis:
  - affirmation: "La trace donne les numéros de ligne des appels."
    reponse: vrai
    explication: "Ils aident à retrouver le code."
    phrase: "La première ligne `at` est l'endroit où l'exception a été levée."
  - affirmation: "Seul le nom de l'exception est utile dans une stack trace."
    reponse: faux
    explication: "Les lignes `at` situent le problème."
    phrase: "Ne lire que le nom de l'exception et ignorer les lignes `at`."
---

## Définition

Une **stack trace** est **la liste des appels** affichée avec une exception, du plus récent au plus ancien. Elle indique les fichiers et les numéros de ligne, pour remonter jusqu'à l'origine.

## Analogie

Les traces de pas qu'on remonte pour savoir d'où vient quelqu'un.

## En pratique

```text
java.lang.NullPointerException
    at Panier.total(Panier.java:12)
    at Caisse.payer(Caisse.java:30)
    at CaisseTest.paie(CaisseTest.java:8)
```

## Pièges courants

- Ne lire que le nom de l'exception et ignorer les lignes `at`.
- Oublier de regarder la partie `Caused by:`.

## À retenir

- La première ligne `at` est l'endroit où l'exception a été levée.
- Cherche la première ligne qui cite ton propre code.
