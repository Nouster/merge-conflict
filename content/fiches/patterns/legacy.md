---
mot: "LEGACY"
titre: "Code hérité"
niveau: 1
voir_aussi: ["SPAGHETTI", "ENVY", "RENAME"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "Des tests de caractérisation aident à modifier un code hérité."
    reponse: vrai
    explication: "Ils figent le comportement actuel."
    phrase: "On ajoute des tests avant de modifier."
  - affirmation: "Tout réécrire est toujours la voie la plus sûre."
    reponse: faux
    explication: "Une réécriture perd souvent des cas connus."
    phrase: "Vouloir tout réécrire d'un coup."
---

## Définition

Le **code hérité** (legacy) est un code **ancien, utile et risqué à changer**, souvent faute de tests.

## Analogie

Une vieille maison habitée : on rénove pièce par pièce.

## En Java

```java
class Invoice {
    /** Ancien calcul : on le couvre d'un test avant d'y toucher. */
    int total(int net) { return net + net / 5; }
}
```

## Pièges courants

- Vouloir tout réécrire d'un coup.
- Modifier sans filet de tests.

## À retenir

- On ajoute des tests avant de modifier.
- On modernise par petits pas.
