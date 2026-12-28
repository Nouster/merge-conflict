---
mot: AWARE
titre: "Interface *Aware*"
niveau: 2
voir_aussi: ["HANDLER", "FLAG"]
docs:
  - titre: "Spring Framework – Web on Servlet Stack"
    url: https://docs.spring.io/spring-framework/reference/web/webmvc.html
defis:
  - affirmation: "Implémenter ApplicationContextAware permet de recevoir le contexte."
    reponse: vrai
    explication: "Spring appelle la méthode setter après la création du bean."
    phrase: "Les interfaces Aware sont des rappels de Spring."
  - affirmation: "Aware est une annotation qui injecte automatiquement un champ."
    reponse: faux
    explication: "C'est une interface, pas une annotation."
    phrase: "Les interfaces Aware sont des rappels de Spring."
---

## Définition

Interface dont le nom finit par **Aware** : elle permet à un bean de **recevoir** un élément du conteneur Spring, comme le contexte.

## Analogie

Comme un employé qui demande à recevoir l'annuaire de l'entreprise à son arrivée.

## En Java

```java
public class Bienvenue implements ApplicationContextAware {
    public void setApplicationContext(ApplicationContext ctx) {
        this.ctx = ctx; // reçu après la création du bean
    }
}
```

## Pièges courants

- S'en servir par réflexe : le contexte s'injecte aussi par le constructeur, plus simplement.
- Ces interfaces servent surtout au code d'infrastructure, rarement au métier.

## À retenir

- Les interfaces Aware sont des rappels de Spring.
- Préférer l'injection par constructeur quand c'est possible.
