---
mot: "NAME"
titre: "Nom"
niveau: 1
voir_aussi: ["PATTERN", "ACTOR", "GOF"]
docs:
  - titre: "OMG – Spécification UML"
    url: https://www.omg.org/spec/UML/
defis:
  - affirmation: "Nommer une classe d'après le patron aide le lecteur."
    reponse: vrai
    explication: "Si elle le respecte."
    phrase: "Un nom partagé raccourcit les discussions."
  - affirmation: "Le nom d'un patron change à chaque projet."
    reponse: faux
    explication: "Il est partagé."
    phrase: "Nommer d'après la technique plutôt que le rôle."
---

## Définition

Le **nom** d'un patron donne à l'équipe un **vocabulaire commun**.

## Analogie

Dire « sandwich » plutôt que décrire ses couches.

## En Java

```java
interface Factory { Object create(); }   // le nom annonce le patron
```

## Pièges courants

- Nommer d'après la technique plutôt que le rôle.
- Donner un nom de patron à un code qui n'en est pas un.

## À retenir

- Un nom partagé raccourcit les discussions.
- Il figure dans la fiche de chaque patron.
