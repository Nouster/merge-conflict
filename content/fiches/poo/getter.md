---
mot: GETTER
titre: "Getter"
niveau: 1
voir_aussi: [SETTER, PRIVATE, FIELD]
docs:
  - titre: "The Java Tutorials – Variables"
    url: https://docs.oracle.com/javase/tutorial/java/nutsandbolts/variables.html
defis:
  - affirmation: "Un getter donne accès en lecture."
    reponse: vrai
    explication: "Le champ reste privé."
    phrase: "Il lit, il ne modifie pas."
  - affirmation: "Un getter doit modifier le champ lu."
    reponse: faux
    explication: "Modifier est le rôle d'un setter."
    phrase: "Ajouter des getters à tous les champs sans besoin."
---

## Définition

Un getter est une **méthode de lecture d'un champ privé**, souvent nommée `getX` ou `isX`.

## Analogie

Le guichet qui montre votre solde sans ouvrir le coffre.

## En Java

```java
class Compte {
  private int solde;
  int getSolde() { return solde; } // lecture seule
}
```

## Pièges courants

- Ajouter des getters à tous les champs sans besoin.
- Renvoyer une liste interne que l'appelant peut modifier.

## À retenir

- Il lit, il ne modifie pas.
- `isX` pour les booléens.
