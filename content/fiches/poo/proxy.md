---
mot: PROXY
titre: "Proxy (mandataire)"
niveau: 3
voir_aussi: [DECORATOR, ADAPTER]
docs:
  - titre: "The Java Tutorials – What Is an Object?"
    url: https://docs.oracle.com/javase/tutorial/java/concepts/object.html
defis:
  - affirmation: "Un proxy peut retarder la création d'un objet coûteux."
    reponse: vrai
    explication: "C'est un usage courant."
    phrase: "Même interface."
  - affirmation: "Un proxy change l'interface de l'objet."
    reponse: faux
    explication: "Il la garde."
    phrase: "Confondre avec le décorateur, qui ajoute un comportement."
---

## Définition

Un proxy est **un intermédiaire de même interface qui contrôle l'accès** à un objet.

## Analogie

Une secrétaire qui filtre les appels.

## En Java

```java
interface Image { void afficher(); }
class Paresseuse implements Image { public void afficher() { /* charge au besoin */ } }
```

## Pièges courants

- Confondre avec le décorateur, qui ajoute un comportement.
- Oublier qu'un proxy dynamique ne couvre que des interfaces.

## À retenir

- Même interface.
- Contrôle l'accès.
