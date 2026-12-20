---
mot: EAGER
titre: Eager
niveau: 2
voir_aussi: [LAZY, BEAN, CONTEXTE]
docs:
  - titre: Spring Framework – Lazy-initialized Beans
    url: https://docs.spring.io/spring-framework/reference/core/beans/dependencies/factory-lazy-init.html
defis:
  - affirmation: "Un singleton Spring ordinaire est créé seulement à son premier usage."
    reponse: faux
    explication: "Il est créé dès le démarrage, c'est le mode « eager »."
    phrase: "Croire que Spring crée les beans seulement à la demande : sans `@Lazy`, tout est instancié au lancement."
  - affirmation: "Un bean créé au démarrage fait échouer le lancement si sa configuration est fausse."
    reponse: vrai
    explication: "Les erreurs se voient tout de suite."
    phrase: "Une erreur de configuration se voit au lancement."
---

## Définition

Un bean **eager** est **créé dès le démarrage** du conteneur, avant toute requête. C'est le comportement par défaut des singletons.

## Analogie

Le café préparé avant l'ouverture du magasin : il est déjà chaud quand le premier client arrive.

## En pratique

```properties
# comportement par défaut : tout est créé au lancement
spring.main.lazy-initialization=false
```

## Pièges courants

- Croire que Spring crée les beans seulement à la demande : sans `@Lazy`, tout est instancié au lancement.
- Oublier le coût : beaucoup de beans eager allongent le démarrage.

## À retenir

- Créé dès le démarrage.
- Une erreur de configuration se voit au lancement.
