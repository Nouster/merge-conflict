---
mot: CYCLE
titre: Cycle
niveau: 2
voir_aussi: [BEAN, LAZY, CONTEXTE]
docs:
  - titre: Spring Framework – Lifecycle Callbacks
    url: https://docs.spring.io/spring-framework/reference/core/beans/factory-nature.html
defis:
  - affirmation: "Le conteneur appelle la méthode d'initialisation avant d'injecter les dépendances."
    reponse: faux
    explication: "Il l'appelle après l'injection : le bean est alors complet."
    phrase: "Utiliser une dépendance dans le constructeur sans qu'elle soit encore injectée par champ : elle est `null`."
  - affirmation: "Un bean passe par la création, l'injection, l'initialisation, l'usage puis la destruction."
    reponse: vrai
    explication: "Ce sont les étapes de son cycle de vie."
    phrase: "Création, injection, init, usage, destruction."
---

## Définition

Le **cycle de vie** d'un bean enchaîne : **création, injection, initialisation, usage, destruction**. Le conteneur te laisse brancher du code à certaines étapes.

## Analogie

La vie d'un employé : embauche, formation, travail, départ ; l'entreprise intervient à chaque étape.

## En Java

```java
@Component
class Cache {
    @PostConstruct void charge() { }   // après l'injection
    @PreDestroy void vide() { }        // avant la fermeture
}
```

## Pièges courants

- Utiliser une dépendance dans le constructeur sans qu'elle soit encore injectée par champ : elle est `null`.
- Compter sur la destruction d'un prototype : elle n'a pas lieu.

## À retenir

- Création, injection, init, usage, destruction.
- L'initialisation vient après l'injection.
