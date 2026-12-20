---
mot: INIT
titre: Initialisation
niveau: 2
voir_aussi: [CYCLE, CONTEXTE, DESTROY]
docs:
  - titre: Spring Framework – Lifecycle Callbacks
    url: https://docs.spring.io/spring-framework/reference/core/beans/factory-nature.html
defis:
  - affirmation: "Le code d'initialisation d'un bean s'exécute avant que ses dépendances soient injectées."
    reponse: faux
    explication: "Il s'exécute après : c'est le but de `@PostConstruct`."
    phrase: "Utiliser les champs injectés dans le constructeur : ils ne sont pas encore remplis."
  - affirmation: "`@PostConstruct` permet de préparer le bean une fois ses dépendances reçues."
    reponse: vrai
    explication: "Il est complet à ce moment."
    phrase: "Après l'injection, avant l'usage."
---

## Définition

L'**initialisation** est l'**étape qui suit l'injection** : le bean a reçu ses dépendances et prépare son état (remplir un cache, ouvrir une connexion) avant d'être utilisé. Elle se code avec `@PostConstruct`.

## Analogie

Le dernier réglage d'un instrument avant le concert : il est monté, il reste à l'accorder.

## En Java

```java
@Component
class Catalogue {
    @Autowired Depot depot;
    @PostConstruct
    void charge() { depot.tout(); }   // `depot` est déjà injecté
}
```

## Pièges courants

- Utiliser les champs injectés dans le constructeur : ils ne sont pas encore remplis.
- Y faire un traitement très long : le démarrage de l'application reste bloqué.

## À retenir

- Après l'injection, avant l'usage.
- `@PostConstruct` marque la méthode.
