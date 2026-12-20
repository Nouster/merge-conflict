---
mot: AUTOAPPEL
titre: Auto-invocation
niveau: 3
voir_aussi: [PROXY, TRANSACTION, ASYNC]
docs:
  - titre: Spring Framework – Understanding AOP Proxies
    url: https://docs.spring.io/spring-framework/reference/core/aop/proxying.html#aop-understanding-aop-proxies
defis:
  - affirmation: "Une méthode `@Transactional` appelée depuis sa propre classe ouvre une transaction."
    reponse: faux
    explication: "L'appel interne contourne le proxy : rien ne s'ouvre."
    phrase: "Poser l'annotation et ne pas voir qu'elle ne s'applique pas à un appel interne."
  - affirmation: "On corrige l'auto-invocation en déplaçant la méthode dans un autre bean."
    reponse: vrai
    explication: "L'appel passe alors par le proxy."
    phrase: "L'appel interne contourne le proxy."
---

## Définition

L'**auto-invocation** est un **appel d'une méthode par une autre de la même classe** : il ne passe pas par le proxy, donc `@Transactional`, `@Async` ou `@Cacheable` sont ignorés.

## Analogie

Se parler à soi-même : le secrétaire (le proxy) n'entend pas la demande.

## En Java

```java
@Service
class Virements {
    void tous() { un(); }                  // appel interne : pas de transaction ici
    @Transactional void un() { }
}
```

## Pièges courants

- Poser l'annotation et ne pas voir qu'elle ne s'applique pas à un appel interne.
- Rendre la méthode `private` : le proxy ne peut pas l'intercepter.

## À retenir

- L'appel interne contourne le proxy.
- Déplacer la méthode dans un autre bean.
