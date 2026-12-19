---
mot: VALUE
titre: "@Value"
niveau: 1
voir_aussi: [PROPERTIES, YAML, ENVIRONNEMENT]
docs:
  - titre: Spring Framework – @Value
    url: https://docs.spring.io/spring-framework/reference/core/beans/annotation-config/value-annotations.html
defis:
  - affirmation: "`@Value` ne peut lire que des nombres."
    reponse: faux
    explication: "Elle lit aussi du texte, des booléens, des listes."
    phrase: "Oublier la clé dans la config sans défaut : l'application refuse de démarrer."
  - affirmation: "On peut donner une valeur par défaut avec `:`."
    reponse: vrai
    explication: "`${app.nom:Inconnu}` sert si la clé est absente."
    phrase: "`${clé}` lit la configuration."
---

## Définition

`@Value` **injecte dans un champ une valeur lue dans la configuration**. `@Value("${app.nom}")` lit la clé `app.nom` des fichiers ou de l'environnement.

## Analogie

Une étiquette « à remplir » sur un formulaire : la valeur vient d'ailleurs, pas du code.

## En Java

```java
@Component
class Accueil {
    @Value("${app.nom:Inconnu}")   // clé, avec défaut
    private String nom;
}
```

## Pièges courants

- Oublier la clé dans la config sans défaut : l'application refuse de démarrer.
- Écrire `@Value("app.nom")` sans `${}` : on injecte le texte brut « app.nom ».

## À retenir

- `${clé}` lit la configuration.
- `${clé:défaut}` évite la panne.
