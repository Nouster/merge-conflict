---
mot: SINGLE
titre: "Portée singleton"
niveau: 1
voir_aussi: ["PATTERN", "LOCAL"]
docs:
  - titre: "Spring Framework – The IoC Container"
    url: https://docs.spring.io/spring-framework/reference/core/beans.html
defis:
  - affirmation: "La portée par défaut d'un bean Spring est singleton."
    reponse: vrai
    explication: "Spring crée une seule instance par conteneur."
    phrase: "Un seul bean par conteneur"
  - affirmation: "Chaque injection d'un bean Spring crée une nouvelle instance par défaut."
    reponse: faux
    explication: "La portée singleton partage une seule instance."
    phrase: "Croire que chaque injection crée un bean : toutes reçoivent le même."
---

## Définition

Portée par défaut d'un bean : Spring crée **un seul exemplaire**, partagé dans le conteneur.

## Analogie

Comme un seul photocopieur au bureau, que tout le monde utilise.

## En Java

```java
@Scope("singleton") // un seul exemplaire partagé
@Component
class Cache {
}
```

## Pièges courants

- Croire que chaque injection crée un bean : toutes reçoivent le même.
- Y garder un champ modifiable : plusieurs threads l'écrivent en même temps.

## À retenir

- Un seul bean par conteneur
- Portée par défaut
