---
mot: OBJECTFACTORY
titre: "ObjectFactory"
niveau: 2
voir_aussi: ["LIFECYCLE", "NESTED"]
docs:
  - titre: "Spring Framework – The IoC Container"
    url: https://docs.spring.io/spring-framework/reference/core/beans.html
defis:
  - affirmation: "getObject() peut renvoyer une nouvelle instance à chaque appel."
    reponse: vrai
    explication: "Cela dépend de la portée du bean fabriqué."
    phrase: "Instance à la demande"
  - affirmation: "getObject() renvoie toujours la même instance."
    reponse: faux
    explication: "Pour un prototype, chaque appel crée une instance."
    phrase: "Appeler `getObject()` une seule fois et garder le résultat : on perd le bean de la requête suivante."
---

## Définition

**ObjectFactory** est une fabrique injectée qui appelle `getObject()` pour obtenir une instance au moment voulu.

## Analogie

Comme un guichet où l'on redemande un ticket neuf à chaque passage.

## En Java

```java
@Component
public class Panier {
    @Autowired
    private ObjectFactory<Ligne> lignes; // nouvelle Ligne à chaque getObject()
}
```

## Pièges courants

- La confondre avec le bean lui-même : elle le fournit à la demande.
- Appeler `getObject()` une seule fois et garder le résultat : on perd le bean de la requête suivante.

## À retenir

- Instance à la demande
- Utile avec les prototypes
