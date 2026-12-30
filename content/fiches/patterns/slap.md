---
mot: SLAP
titre: SLAP (Single Level of Abstraction)
niveau: 1
voir_aussi: []
docs:
- titre: Documentation SLAP (Single Level of Abstraction)
  url: https://martinfowler.com/bliki/FunctionLength.html
defis:
- affirmation: Extraire un détail technique dans une méthode nommée aide à respecter SLAP.
  reponse: vrai
  explication: Un niveau d'abstraction par méthode.
  phrase: Un niveau d'abstraction par méthode.
- affirmation: Mêler des détails de bas niveau aux étapes métier respecte SLAP.
  reponse: faux
  explication: Extraire le détail dans une méthode nommée.
  phrase: 'Mêler une boucle de bas niveau aux étapes métier : extraire le détail dans une méthode nommée.'
---

## Définition

SLAP demande que **toutes les instructions d'une méthode restent au même niveau d'abstraction**. Le lecteur suit ainsi l'intention sans sauter entre grandes étapes et détails.

## Analogie

Une recette dit de préparer la sauce, sans expliquer au milieu comment fabriquer la casserole.

## En Java

```java
class Checkout {
    void run() { // seulement des étapes de même niveau
        validate();
        pay();
        sendReceipt();
    }
    void validate() {}
    void pay() {}
    void sendReceipt() {}
}
```

## Pièges courants

- Mêler une boucle de bas niveau aux étapes métier : extraire le détail dans une méthode nommée.
- Extraire chaque ligne dans sa méthode : extraire seulement ce qui change de niveau.

## À retenir

- Un niveau d'abstraction par méthode.
- Extraire les détails sous un nom clair.
