---
mot: PROXY
titre: Proxy
niveau: 2
voir_aussi: [CONFIGURATION, BEAN, SERVICE]
docs:
  - titre: Spring Framework – Proxying Mechanisms
    url: https://docs.spring.io/spring-framework/reference/core/aop/proxying.html
defis:
  - affirmation: "`@Transactional` agit même quand une méthode appelle une autre méthode de la même classe."
    reponse: faux
    explication: "L'appel interne contourne le proxy : l'annotation est ignorée."
    phrase: "Appeler une méthode `@Transactional` depuis la même classe : l'appel ne passe pas par le proxy, rien ne se produit."
  - affirmation: "Spring place souvent un proxy devant un bean pour y ajouter un comportement (transaction, sécurité)."
    reponse: vrai
    explication: "C'est le principe de ces annotations."
    phrase: "Les annotations d'AOP agissent via un proxy."
---

## Définition

Un **proxy** est un **objet intermédiaire** que Spring met devant ton bean : il reçoit les appels, ajoute un comportement (transaction, sécurité, cache), puis appelle le vrai bean.

## Analogie

Un secrétaire devant un directeur : toute demande passe par lui, qui note, filtre, puis transmet.

## En Java

```java
@Service
class Virement {
    @Transactional
    void effectuer() { }       // ne marche que si l'appel passe par le proxy
}
```

## Pièges courants

- Appeler une méthode `@Transactional` depuis la même classe : l'appel ne passe pas par le proxy, rien ne se produit.
- Marquer une méthode `private` : le proxy ne peut pas l'intercepter.

## À retenir

- Les annotations d'AOP agissent via un proxy.
- Un appel interne contourne le proxy.
