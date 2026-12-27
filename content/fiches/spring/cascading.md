---
mot: CASCADING
titre: "Cascade (JPA)"
niveau: 2
voir_aussi: ["DENY", "CLOSE"]
docs:
  - titre: "Spring Security – Reference"
    url: https://docs.spring.io/spring-security/reference/index.html
defis:
  - affirmation: "Avec une cascade REMOVE, supprimer le parent supprime aussi ses enfants."
    reponse: vrai
    explication: "L'opération est propagée aux entités liées."
    phrase: "La cascade se déclare sur la relation parent."
  - affirmation: "La cascade s'applique automatiquement à toutes les relations."
    reponse: faux
    explication: "Elle doit être déclarée explicitement sur chaque relation."
    phrase: "Une cascade trop large peut supprimer plus que prévu."
---

## Définition

Option qui **propage** une opération (persist, remove) du parent vers les entités liées, pour éviter de les gérer une à une.

## Analogie

Comme une réservation de groupe : valider le groupe valide aussi chaque billet.

## En Java

```java
@OneToMany(mappedBy = "commande", cascade = CascadeType.REMOVE)
private List<Ligne> lignes; // supprimer la commande supprime ses lignes
```

## Pièges courants

- Une cascade trop large peut supprimer plus que prévu.
- CascadeType.ALL inclut aussi des opérations dangereuses.

## À retenir

- La cascade se déclare sur la relation parent.
- Elle propage persist, remove, merge, etc.
