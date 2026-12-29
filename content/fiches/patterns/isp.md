---
mot: ISP
titre: ISP
niveau: 3
voir_aussi: []
docs:
- titre: en.wikipedia.org
  url: https://en.wikipedia.org/wiki/Interface_segregation_principle
defis:
- affirmation: Interfaces fines.
  reponse: vrai
  explication: 'Le principe de ségrégation des interfaces : un client ne dépend pas de méthodes qu''il n''utilise pas..'
  phrase: Interfaces fines.
- affirmation: 'Bonne idée : créer une grosse interface « au cas où ».'
  reponse: faux
  explication: Les classes lèvent des exceptions.
  phrase: 'Créer une grosse interface « au cas où » : les classes lèvent des exceptions.'
---

## Définition

Le principe de **ségrégation des interfaces** : un client ne dépend pas de méthodes qu'il n'utilise pas.

## Analogie

Une télécommande par appareil plutôt qu'une à cent boutons.

## En Java

```java
interface Printer { void print(); }
interface Scanner { void scan(); } // séparées
```

## Pièges courants

- Créer une grosse interface « au cas où » : les classes lèvent des exceptions.
- Découper une méthode par interface sans besoin : le code s'éparpille.

## À retenir

- Interfaces fines.
- Selon les besoins du client.
