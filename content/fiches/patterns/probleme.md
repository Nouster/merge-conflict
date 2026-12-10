---
mot: PROBLEME
titre: Problème (d'un patron)
niveau: 1
voir_aussi: [PATRON, SOLUTION, CONTEXTE]
docs:
  - titre: Refactoring.Guru – Qu'est-ce qu'un patron de conception ?
    url: https://refactoring.guru/fr/design-patterns/what-is-pattern
defis:
  - affirmation: "On choisit d'abord un patron, puis on cherche où l'utiliser."
    reponse: faux
    explication: "On part du problème ; le patron vient ensuite, s'il aide."
    phrase: "On part du problème, le patron vient ensuite."
  - affirmation: "Un patron ne vaut que s'il résout un problème présent dans le code."
    reponse: vrai
    explication: "Sinon, il ajoute de la complexité pour rien."
    phrase: "Un patron ne vaut que s'il résout un problème présent."
---

## Définition

Chaque patron répond à un **problème** de conception qui revient souvent : créer des objets sans dépendre de leur classe, prévenir des objets d'un changement, ajouter une option sans toucher au code… On part **toujours** du problème.

## Analogie

Un médicament : on le prend parce qu'on a un symptôme, pas pour en avoir pris un.

## En Java

```java
// Problème : chaque nouveau mode de livraison oblige à modifier ce switch
class Livraison {
    double prix(String mode, double poids) {
        switch (mode) {
            case "standard": return 5;
            case "express": return 5 + poids * 2;
            default: throw new IllegalArgumentException(mode);
        }
    }
}
// Ce problème précis (des variantes qui se multiplient) appelle le patron Stratégie.
```

## Pièges courants

- Ajouter un patron « pour faire propre », sans problème à résoudre.
- Décrire le patron avant d'avoir décrit ce qui coince.

## À retenir

- On part du problème, le patron vient ensuite.
- Un patron ne vaut que s'il résout un problème présent.
