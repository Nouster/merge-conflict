---
mot: "PROBLEM"
titre: "Problème"
niveau: 1
voir_aussi: ["PATTERN", "ACTOR", "GOF"]
docs:
  - titre: "OMG – Spécification UML"
    url: https://www.omg.org/spec/UML/
defis:
  - affirmation: "Un patron sans problème à résoudre n'apporte que de la complexité."
    reponse: vrai
    explication: "Il faut partir du besoin."
    phrase: "Le problème justifie le patron."
  - affirmation: "La description d'un patron ne parle que de code."
    reponse: faux
    explication: "Elle décrit d'abord le problème."
    phrase: "Choisir la solution avant d'avoir compris le problème."
---

## Définition

Le **problème** d'un patron dit **quand il s'applique** et quelle difficulté il résout.

## Analogie

Le symptôme qu'un médecin cherche avant de prescrire.

## En Java

```java
interface Payment { void pay(int cents); }   // problème : plusieurs moyens, un seul appel
```

## Pièges courants

- Choisir la solution avant d'avoir compris le problème.
- Appliquer un patron à un problème absent.

## À retenir

- Le problème justifie le patron.
- Il figure dans sa description.
