---
mot: NESTED
titre: "Propagation NESTED"
niveau: 2
voir_aussi: ["MERGE", "ORPHAN"]
docs:
  - titre: "Spring Framework – The IoC Container"
    url: https://docs.spring.io/spring-framework/reference/core/beans.html
defis:
  - affirmation: "NESTED crée un savepoint dans la transaction courante."
    reponse: vrai
    explication: "Un rollback peut revenir à ce point."
    phrase: "Savepoint dans la transaction parente"
  - affirmation: "NESTED ouvre toujours une transaction indépendante."
    reponse: faux
    explication: "C'est le rôle de REQUIRES_NEW."
    phrase: "NESTED lance toujours une transaction indépendante."
---

## Définition

**NESTED** exécute la méthode dans un savepoint de la transaction courante : un rollback n'annule que cette partie.

## Analogie

Comme une sauvegarde de partie en cours de niveau : on peut revenir à ce point sans tout perdre.

## En Java

```java
@Service
public class Commande {
    @Transactional(propagation = Propagation.NESTED) // sous-transaction avec savepoint
    public void ajouterLigne() {}
}
```

## Pièges courants

- NESTED lance toujours une transaction indépendante.
- NESTED ne fonctionne que sans transaction parente.

## À retenir

- Savepoint dans la transaction parente
- Différent de REQUIRES_NEW
