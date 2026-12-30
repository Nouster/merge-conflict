---
mot: MUTATOR
titre: "Mutateur"
niveau: 2
voir_aussi: [SETTER, ACCESSOR]
docs:
  - titre: "The Java Tutorials – Variables"
    url: https://docs.oracle.com/javase/tutorial/java/nutsandbolts/variables.html
defis:
  - affirmation: "Un setter est un mutateur."
    reponse: vrai
    explication: "Il modifie un champ."
    phrase: "Il change l'état."
  - affirmation: "Un objet immuable a beaucoup de mutateurs."
    reponse: faux
    explication: "Il n'en a aucun."
    phrase: "Fournir un mutateur à tous les champs."
---

## Définition

Un mutateur est une **méthode qui modifie l'état** d'un objet.

## Analogie

La molette qui change le volume.

## En Java

```java
class Volume {
  private int v;
  void setV(int x) { v = x; } // mutateur
}
```

## Pièges courants

- Fournir un mutateur à tous les champs.
- Ne pas valider la valeur reçue.

## À retenir

- Il change l'état.
- Il peut refuser une valeur.
