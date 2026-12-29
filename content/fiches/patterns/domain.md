---
mot: DOMAIN
titre: Domain (domaine métier)
niveau: 1
voir_aussi: []
docs:
- titre: Documentation Domain (domaine métier)
  url: https://martinfowler.com/bliki/DomainDrivenDesign.html
defis:
- affirmation: Les règles métier ont leur place dans les objets du domaine.
  reponse: vrai
  explication: Le domaine porte les règles métier.
  phrase: Le domaine porte les règles métier.
- affirmation: Les règles métier ont leur place dans les contrôleurs web.
  reponse: faux
  explication: Les porter dans les objets du domaine.
  phrase: 'Placer les règles métier dans les contrôleurs : les porter dans les objets du domaine.'
---

## Définition

Le domaine est **le métier que le logiciel modélise**, avec ses règles et son vocabulaire. L'isoler de la technique permet de le faire évoluer avec les experts métier.

## Analogie

Les règles du tennis existent indépendamment du stade et des caméras qui filment le match.

## En Java

```java
class Account {
    private long balance = 100;
    void withdraw(long amount) {
        if (amount > balance) throw new IllegalStateException(); // règle métier
        balance -= amount;
    }
}
```

## Pièges courants

- Placer les règles métier dans les contrôleurs : les porter dans les objets du domaine.
- Nommer les classes d'après les tables : reprendre les mots des experts métier.

## À retenir

- Le domaine porte les règles métier.
- Son vocabulaire est celui des experts.
