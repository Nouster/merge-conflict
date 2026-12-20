---
mot: SCOPE
titre: Scope
niveau: 2
voir_aussi: [SINGLETON, PROTOTYPE, REQUEST, CYCLE]
docs:
  - titre: Spring Framework – Bean Scopes
    url: https://docs.spring.io/spring-framework/reference/core/beans/factory-scopes.html
defis:
  - affirmation: "Par défaut, Spring crée une nouvelle instance du bean à chaque injection."
    reponse: faux
    explication: "Par défaut c'est un singleton : une seule instance partagée."
    phrase: "Croire que chaque injection fabrique un nouvel objet : sans précision, tout le monde partage la même instance."
  - affirmation: "Le scope dit combien d'instances d'un bean le conteneur crée et combien de temps elles vivent."
    reponse: vrai
    explication: "C'est sa définition même."
    phrase: "Scope par défaut : singleton."
---

## Définition

Le **scope** d'un bean fixe **combien d'instances existent et combien de temps elles vivent**. Spring en propose plusieurs : `singleton` (par défaut), `prototype`, et pour le web `request` et `session`.

## Analogie

Une ligne de gobelets en carton dans un bureau : un seul gobelet pour tous (singleton) ou un gobelet neuf à chaque café (prototype).

## En Java

```java
@Component
@Scope("prototype")      // un nouvel objet à chaque demande
class Panier { }
```

## Pièges courants

- Croire que chaque injection fabrique un nouvel objet : sans précision, tout le monde partage la même instance.
- Mettre un état propre à l'utilisateur dans un bean singleton : il serait partagé entre tous.

## À retenir

- Scope par défaut : singleton.
- Un état propre à chaque utilisateur ne va pas dans un singleton.
