---
mot: "INTENT"
titre: "Intention"
niveau: 1
voir_aussi: ["PATTERN", "ACTOR", "GOF"]
docs:
  - titre: "OMG – Spécification UML"
    url: https://www.omg.org/spec/UML/
defis:
  - affirmation: "Strategy et State ont un code proche mais une intention différente."
    reponse: vrai
    explication: "Le but les sépare."
    phrase: "L'intention distingue des patrons proches."
  - affirmation: "L'intention d'un patron décrit ses noms de classes."
    reponse: faux
    explication: "Elle décrit son but."
    phrase: "Choisir un patron sur la forme du code seule."
---

## Définition

L'**intention** d'un patron résume en une phrase **ce qu'il cherche à obtenir**.

## Analogie

La raison d'être affichée sur la devanture.

## En Java

```java
interface Discount { int apply(int price); }   // intention : changer de calcul à volonté
```

## Pièges courants

- Choisir un patron sur la forme du code seule.
- Sauter la lecture de l'intention.

## À retenir

- L'intention distingue des patrons proches.
- Elle tient en une phrase.
