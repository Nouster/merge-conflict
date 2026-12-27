---
mot: "PROXYGEN"
titre: "Génération de proxy"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Une méthode `final` ne peut pas être interceptée par sous-classage."
    reponse: vrai
    explication: "Elle n'est pas redéfinie."
    phrase: "Interfaces ou sous-classes."
  - affirmation: "Les proxys interceptent toutes les méthodes."
    reponse: faux
    explication: "Pas les `final`."
    phrase: "Dépendre du nom de la classe générée."
---

## Définition

La **génération de proxy** crée des **classes mandataires à l'exécution**.

## Analogie

Fabriquer des doublures sur mesure.

## En Java

```java
interface Api { void call(); }
class Dyn { Api make() { return (Api) java.lang.reflect.Proxy.newProxyInstance(Api.class.getClassLoader(), new Class<?>[]{Api.class}, (p, m, a) -> null); } }
```

## Pièges courants

- Dépendre du nom de la classe générée.
- Ignorer les méthodes `final`.

## À retenir

- Interfaces ou sous-classes.
- À l'exécution.
