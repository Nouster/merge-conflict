---
mot: REQUIRED
titre: REQUIRED
niveau: 3
voir_aussi: [TRANSACTION, ROLLBACK, ISOLATION]
docs:
  - titre: Spring Framework – Transaction Propagation
    url: https://docs.spring.io/spring-framework/reference/data-access/transaction/declarative/tx-propagation.html
defis:
  - affirmation: "`REQUIRED` ouvre toujours une nouvelle transaction indépendante."
    reponse: faux
    explication: "Elle rejoint la transaction en cours, ou en crée une s'il n'y en a pas."
    phrase: "Croire que chaque méthode a sa propre transaction : sans `REQUIRES_NEW`, elles partagent la même."
  - affirmation: "`REQUIRES_NEW` suspend la transaction en cours et en ouvre une indépendante."
    reponse: vrai
    explication: "Contrairement à `REQUIRED`."
    phrase: "Rejoint ou crée."
---

## Définition

**`REQUIRED`** est la **propagation par défaut** : si une transaction existe, la méthode la rejoint ; sinon elle en crée une. Si l'appelée échoue, toute la transaction est annulée.

## Analogie

Monter dans un bus déjà en route, ou en prendre un si aucun n'est là.

## En Java

```java
@Transactional(propagation = Propagation.REQUIRED)       // valeur par défaut
void paye() { }
```

## Pièges courants

- Croire que chaque méthode a sa propre transaction : sans `REQUIRES_NEW`, elles partagent la même.
- Attraper une exception d'une méthode jointe : la transaction reste marquée à annuler.

## À retenir

- Rejoint ou crée.
- `REQUIRES_NEW` en crée une indépendante.
