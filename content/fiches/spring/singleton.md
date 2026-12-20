---
mot: SINGLETON
titre: Singleton
niveau: 2
voir_aussi: [SCOPE, PROTOTYPE, BEAN]
docs:
  - titre: Spring Framework – The Singleton Scope
    url: https://docs.spring.io/spring-framework/reference/core/beans/factory-scopes.html#beans-factory-scopes-singleton
defis:
  - affirmation: "Le singleton Spring est unique dans toute la JVM, comme le patron de conception."
    reponse: faux
    explication: "Il est unique par conteneur, pas par JVM : deux conteneurs ont chacun le leur."
    phrase: "Le confondre avec le patron Singleton du GoF : ici l'unicité vaut pour un conteneur, pas pour la JVM."
  - affirmation: "Deux classes qui se font injecter le même bean singleton reçoivent la même instance."
    reponse: vrai
    explication: "C'est l'effet du scope singleton."
    phrase: "Une instance partagée par conteneur."
---

## Définition

Un bean **singleton** est **créé une seule fois par conteneur**, puis partagé par toutes les classes qui l'injectent. C'est le scope par défaut de Spring.

## Analogie

La machine à café de l'étage : tout le monde utilise la même, elle garde donc l'état de la dernière personne.

## En Java

```java
@Service
class Compteur {
    private int total;               // partagé par tous les appelants !
    void incremente() { total++; }
}
```

## Pièges courants

- Le confondre avec le patron Singleton du GoF : ici l'unicité vaut pour un conteneur, pas pour la JVM.
- Y ranger un champ modifiable : plusieurs threads l'écrasent en même temps.

## À retenir

- Une instance partagée par conteneur.
- Un singleton doit rester sans état modifiable.
