---
mot: COHESION
titre: Cohesion (cohésion)
niveau: 1
voir_aussi: []
docs:
- titre: Documentation Cohesion (cohésion)
  url: https://fr.wikipedia.org/wiki/Coh%C3%A9sion_(informatique)
defis:
- affirmation: Une classe dont les méthodes servent un même but est plus facile à nommer.
  reponse: vrai
  explication: Forte cohésion, une classe a un but clair.
  phrase: Forte cohésion, une classe a un but clair.
- affirmation: Une classe Utils fourre-tout est un exemple de forte cohésion.
  reponse: faux
  explication: Ranger chaque méthode avec les données qu'elle sert.
  phrase: 'Créer une classe Utils fourre-tout : ranger chaque méthode avec les données qu''elle sert.'
---

## Définition

La cohésion mesure **à quel point les éléments d'un module servent un même but**. Une forte cohésion rend la classe facile à nommer, à comprendre et à modifier.

## Analogie

Une boîte à couture ne contient que de la couture, pas aussi des vis et des recettes.

## En Java

```java
class Invoice {
    private double net;
    private double rate;
    double tax() { return net * rate; } // toutes les méthodes servent la facture
    double total() { return net + tax(); }
}
```

## Pièges courants

- Créer une classe Utils fourre-tout : ranger chaque méthode avec les données qu'elle sert.
- Découper en classes d'une seule méthode : réunir ce qui change pour la même raison.

## À retenir

- Forte cohésion, une classe a un but clair.
- Ce qui change ensemble reste ensemble.
