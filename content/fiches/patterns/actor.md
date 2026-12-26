---
mot: "ACTOR"
titre: "Acteur UML"
niveau: 1
voir_aussi: ["PATTERN", "GOF", "ROLE"]
docs:
  - titre: "OMG – Spécification UML"
    url: https://www.omg.org/spec/UML/
defis:
  - affirmation: "Un système externe peut être un acteur."
    reponse: vrai
    explication: "Il interagit de l'extérieur."
    phrase: "Un acteur est un rôle, pas un individu."
  - affirmation: "Chaque utilisateur réel doit avoir son propre acteur."
    reponse: faux
    explication: "On modélise les rôles."
    phrase: "Créer un acteur par personne au lieu d'un par rôle."
---

## Définition

En UML, un **acteur** est un **rôle extérieur au système** qui interagit avec lui : personne, service ou appareil.

## Analogie

Au théâtre, le rôle existe quel que soit le comédien.

## En Java

```java
interface Customer {            // acteur : un rôle vu de l'extérieur
    void order(String product);
}
interface Bank { boolean pay(int amount); }   // un système peut l'être aussi
```

## Pièges courants

- Créer un acteur par personne au lieu d'un par rôle.
- Placer les composants internes parmi les acteurs.

## À retenir

- Un acteur est un rôle, pas un individu.
- Il peut être un autre système.
