---
mot: COMMIT
titre: "Commit"
niveau: 2
voir_aussi: ["SORT", "PERSISTENCE"]
docs:
  - titre: "Spring Data JPA – Reference"
    url: https://docs.spring.io/spring-data/jpa/reference/index.html
defis:
  - affirmation: "Une exception non gérée dans une méthode transactionnelle provoque un rollback."
    reponse: vrai
    explication: "La transaction est annulée plutôt que validée."
    phrase: "Une transaction est validée ou annulée en entier."
  - affirmation: "Une méthode @Transactional valide même si une exception est levée."
    reponse: faux
    explication: "Une exception non gérée annule la transaction par défaut."
    phrase: "Une exception levée dans la méthode annule la validation."
---

## Définition

Validation **définitive** d'une transaction : les modifications sont rendues **durables** et visibles par les autres.

## Analogie

Comme signer un contrat à la fin d'une négociation : c'est acté.

## En Java

```java
@Transactional
public void virement(long de, long vers) {
    // les modifications seront validées à la sortie de la méthode
}
```

## Pièges courants

- Une exception levée dans la méthode annule la validation.
- Sans transaction, chaque écriture peut être validée séparément.

## À retenir

- Une transaction est validée ou annulée en entier.
- Spring valide à la sortie normale de la méthode.
