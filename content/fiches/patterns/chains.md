---
mot: "CHAINS"
titre: "Chaînes de messages"
niveau: 2
voir_aussi: ["PARAMETER", "REPLACE", "STRANGLER"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "Une chaîne de getters casse dès qu'un maillon change."
    reponse: vrai
    explication: "Le client est couplé."
    phrase: "Couplage à la structure."
  - affirmation: "Les chaînes de messages réduisent le couplage."
    reponse: faux
    explication: "Elles l'augmentent."
    phrase: "Enchaîner des getters sans fin."
---

## Définition

Les **chaînes de messages** : un appel qui **traverse plusieurs objets** d'affilée.

## Analogie

Demander au voisin du voisin du voisin.

## En Java

```java
class Customer { String city() { return "Lyon"; } }   // délégation à la place de a.getB().getC()
```

## Pièges courants

- Enchaîner des getters sans fin.
- Ajouter partout des méthodes relais.

## À retenir

- Couplage à la structure.
- Cacher la délégation.
