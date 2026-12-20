---
mot: DESTROY
titre: Destroy
niveau: 2
voir_aussi: [CYCLE, CONTEXTE, LAZY]
docs:
  - titre: Spring Framework – Lifecycle Callbacks
    url: https://docs.spring.io/spring-framework/reference/core/beans/factory-nature.html
defis:
  - affirmation: "`@PreDestroy` est appelée sur chaque bean prototype à la fermeture du contexte."
    reponse: faux
    explication: "Les prototypes ne sont pas suivis : elle n'est pas appelée."
    phrase: "Oublier de libérer une connexion : elle fuit à chaque redémarrage à chaud."
  - affirmation: "Une méthode `@PreDestroy` sert à libérer les ressources d'un bean à la fermeture."
    reponse: vrai
    explication: "C'est son usage typique : fichiers, connexions."
    phrase: "Dernière étape : libérer les ressources."
---

## Définition

La **destruction** est la **dernière étape du cycle de vie** : à la fermeture du contexte, la méthode `@PreDestroy` du bean libère fichiers, connexions et threads.

## Analogie

Éteindre les lumières et rendre les clés en quittant le bureau.

## En Java

```java
@Component
class Connexion {
    @PreDestroy
    void ferme() { /* libère la ressource */ }
}
```

## Pièges courants

- Oublier de libérer une connexion : elle fuit à chaque redémarrage à chaud.
- Compter sur cette étape pour un prototype : le conteneur l'ignore.

## À retenir

- Dernière étape : libérer les ressources.
- `@PreDestroy` n'est pas appelée pour un prototype.
