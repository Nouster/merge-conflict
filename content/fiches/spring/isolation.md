---
mot: ISOLATION
titre: Isolation
niveau: 3
voir_aussi: [TRANSACTION, DEADLOCK, ROLLBACK]
docs:
  - titre: Spring Framework – Transaction Isolation
    url: https://docs.spring.io/spring-framework/reference/data-access/transaction/declarative/annotations.html
defis:
  - affirmation: "Une isolation stricte ne coûte rien en performances."
    reponse: faux
    explication: "Plus elle est stricte, plus les transactions attendent."
    phrase: "Choisir SERIALIZABLE par prudence : la base ralentit sous charge."
  - affirmation: "`READ_COMMITTED` ne montre que les changements déjà validés par les autres."
    reponse: vrai
    explication: "C'est un niveau d'isolation courant."
    phrase: "Plus strict = moins d'anomalies, moins de débit."
---

## Définition

L'**isolation** règle **ce qu'une transaction voit des changements des autres** : de `READ_COMMITTED` (valeurs validées) à `SERIALIZABLE` (comme si elles passaient l'une après l'autre). Plus c'est strict, moins le débit est élevé.

## Analogie

Des cabines d'essayage : plus elles sont fermées, moins on se gêne, mais plus on attend.

## En Java

```java
@Transactional(isolation = Isolation.SERIALIZABLE)       // le plus strict, le plus lent
void virement() { }
```

## Pièges courants

- Choisir SERIALIZABLE par prudence : la base ralentit sous charge.
- Ignorer le niveau par défaut de la base : il varie d'un moteur à l'autre.

## À retenir

- Plus strict = moins d'anomalies, moins de débit.
- Le défaut dépend de la base.
