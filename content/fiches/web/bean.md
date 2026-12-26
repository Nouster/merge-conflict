---
mot: BEAN
titre: "Bean"
niveau: 2
voir_aussi: [INJECT, CONFIG]
docs:
  - titre: "Spring Framework"
    url: https://spring.io/projects/spring-framework
defis:
  - affirmation: "Un objet créé avec new est automatiquement injecté dans les beans du conteneur."
    reponse: faux
    explication: "Un objet créé à la main contourne le conteneur : il ne sera pas injecté."
    phrase: "Créer un objet avec new contourne le conteneur : il ne sera pas injecté."
  - affirmation: "Un bean renvoyé par une méthode @Bean est un singleton par défaut."
    reponse: vrai
    explication: "Par défaut, le conteneur crée une seule instance du bean et la partage."
    phrase: "Un bean renvoyé par une méthode @Bean est un singleton par défaut."
---

## Définition

Un **bean** est un objet dont le cycle de vie (création, injection, destruction) est géré par le conteneur Spring.

## Analogie

Un employé enregistré par les ressources humaines : c'est elle qui l'embauche, le rémunère et le réaffecte.

## En pratique

```text
@Bean
ObjectMapper objectMapper() {
    return new ObjectMapper();
}
```

## Pièges courants

- Un bean renvoyé par une méthode @Bean est un singleton par défaut.
- Créer un objet avec new contourne le conteneur : il ne sera pas injecté.

## À retenir

- Bean = objet géré par le conteneur.
- Le conteneur crée et relie les beans déclarés.
