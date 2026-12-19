---
mot: ANNOTATION
titre: Annotation
niveau: 1
voir_aussi: [BEAN, COMPONENT, APPLICATION]
docs:
  - titre: The Java Tutorials – Annotations
    url: https://docs.oracle.com/javase/tutorial/java/annotations/
defis:
  - affirmation: "Une annotation exécute du code quand on la place sur une classe."
    reponse: faux
    explication: "Seule, elle ne fait rien : un programme lit l'étiquette."
    phrase: "Croire qu'elle exécute du code : c'est le programme qui la lit qui agit."
  - affirmation: "Une annotation commence par `@`."
    reponse: vrai
    explication: "Comme `@Override` ou `@Component`."
    phrase: "Une étiquette `@` qui informe un programme."
---

## Définition

Une **annotation** est une **étiquette précédée de `@`** posée sur une classe, une méthode ou un champ. Elle ne fait rien seule : le compilateur ou un framework comme Spring la lit et agit.

## Analogie

Un post-it « fragile » collé sur un colis : il ne protège pas, mais le livreur sait quoi faire.

## En Java

```java
@Component              // Spring lit cette étiquette
class Horloge { }
```

## Pièges courants

- Croire qu'elle exécute du code : c'est le programme qui la lit qui agit.
- Oublier le `@` ou une faute de frappe : l'étiquette n'est pas reconnue.

## À retenir

- Une étiquette `@` qui informe un programme.
- Elle ne fait rien seule.
