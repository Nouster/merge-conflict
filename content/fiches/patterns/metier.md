---
mot: METIER
titre: Logique métier
niveau: 3
voir_aussi: [HEXAGONALE, COEUR, POJO]
docs:
  - titre: Martin Fowler – Domain Logic
    url: https://martinfowler.com/eaaCatalog/domainModel.html
defis:
  - affirmation: "La logique métier a sa place dans le contrôleur web."
    reponse: faux
    explication: "Elle va dans le domaine, au centre."
    phrase: "La logique métier va dans le domaine, au centre."
  - affirmation: "Le code métier devrait se tester sans base ni serveur web."
    reponse: vrai
    explication: "Il ne dépend que de lui-même."
    phrase: "Le code métier se teste sans base ni serveur web."
---

## Définition

La logique **métier** regroupe les **règles de l'entreprise** : une commande ne peut pas être livrée avant d'être payée, une remise ne dépasse pas 30 %. En architecture hexagonale, elle est **au centre**, à l'abri des détails techniques.

## Analogie

Le règlement d'un club : il ne change pas selon que l'inscription se fait sur papier ou en ligne.

## En Java

```java
class Commande {
    private boolean payee;
    private boolean livree;

    void payer() { payee = true; }

    void livrer() {
        if (!payee) throw new IllegalStateException("impayée");   // règle métier
        livree = true;
    }
}
```

## Pièges courants

- Mettre les règles métier dans les contrôleurs ou les requêtes SQL.
- Faire dépendre le code métier d'un framework.

## À retenir

- La logique métier va dans le domaine, au centre.
- Le code métier se teste sans base ni serveur web.
