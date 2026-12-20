---
mot: PRIMARY
titre: Primary
niveau: 2
voir_aussi: [QUALIFIER, AUTOWIRED, BEAN]
docs:
  - titre: Spring Framework – Fine-tuning with @Primary
    url: https://docs.spring.io/spring-framework/reference/core/beans/annotation-config/autowired-primary.html
defis:
  - affirmation: "`@Primary` empêche d'ajouter un autre bean du même type."
    reponse: faux
    explication: "Elle ne bloque rien : elle désigne seulement le candidat par défaut."
    phrase: "Mettre `@Primary` sur deux beans du même type : l'ambiguïté revient."
  - affirmation: "Un `@Qualifier` explicite l'emporte sur `@Primary`."
    reponse: vrai
    explication: "Le choix explicite gagne sur le choix par défaut."
    phrase: "Le `@Qualifier` explicite l'emporte."
---

## Définition

`@Primary` marque **le bean choisi par défaut** quand plusieurs ont le même type. On peut quand même en demander un autre avec `@Qualifier`.

## Analogie

Le plat du jour : sans précision, c'est celui qu'on vous sert ; vous pouvez toujours commander autre chose.

## En Java

```java
@Bean
@Primary                          // injecté si on ne précise rien
Envoi envoiSmtp() { return new EnvoiSmtp(); }
```

## Pièges courants

- Mettre `@Primary` sur deux beans du même type : l'ambiguïté revient.
- Croire qu'elle supprime les autres beans : ils existent toujours.

## À retenir

- Le candidat par défaut.
- Le `@Qualifier` explicite l'emporte.
