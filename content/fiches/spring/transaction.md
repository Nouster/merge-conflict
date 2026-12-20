---
mot: TRANSACTION
titre: Transaction
niveau: 2
voir_aussi: [CASCADE, DATASOURCE, PROXY]
docs:
  - titre: Spring Framework – Transaction Management
    url: https://docs.spring.io/spring-framework/reference/data-access/transaction.html
defis:
  - affirmation: "Une transaction valide chaque opération dès qu'elle réussit, même si la suivante échoue."
    reponse: faux
    explication: "Tout est validé ou tout est annulé."
    phrase: "Poser `@Transactional` sur une méthode appelée depuis la même classe : le proxy est contourné."
  - affirmation: "Un virement bancaire doit être exécuté dans une transaction."
    reponse: vrai
    explication: "Le débit et le crédit réussissent ensemble ou aucun."
    phrase: "Tout ou rien."
---

## Définition

Une **transaction** regroupe des opérations en base qui **réussissent toutes ou sont toutes annulées** (commit ou rollback). `@Transactional` ouvre et ferme la transaction autour d'une méthode.

## Analogie

Un panier à la caisse : on paie tout, ou on repose tout ; jamais la moitié.

## En Java

```java
@Service
class Virement {
    @Transactional                        // débit et crédit : les deux ou aucun
    void effectuer(long de, long vers, int montant) { }
}
```

## Pièges courants

- Poser `@Transactional` sur une méthode appelée depuis la même classe : le proxy est contourné.
- Croire qu'une exception vérifiée annule toujours : par défaut, seules les non vérifiées déclenchent le retour arrière.

## À retenir

- Tout ou rien.
- `@Transactional` agit via un proxy.
