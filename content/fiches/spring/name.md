---
mot: NAME
titre: "Paramètre nommé"
niveau: 1
voir_aussi: ["PATH", "URI"]
docs:
  - titre: "Spring Framework – Web on Servlet Stack"
    url: https://docs.spring.io/spring-framework/reference/web/webmvc.html
defis:
  - affirmation: "Un paramètre de requête relie sa valeur à un nom dans l'adresse."
    reponse: vrai
    explication: "Le nom sert à retrouver la valeur envoyée."
    phrase: "Le nom relie la valeur"
  - affirmation: "Le nom d'un paramètre n'a aucun rôle dans la requête HTTP."
    reponse: faux
    explication: "Il permet de relier la valeur au paramètre Java."
    phrase: "Donner un autre nom à la variable Java sans le préciser : la valeur n'est pas reliée."
---

## Définition

Nom donné à un paramètre, pour le **relier** à une valeur de la requête HTTP.

## Analogie

Comme une étiquette sur un tiroir qui dit ce qu'il contient.

## En Java

```java
public String saluer(@RequestParam(name = "nom") String nom) {
    return "Bonjour " + nom; // nom du paramètre
}
```

## Pièges courants

- Donner un autre nom à la variable Java sans le préciser : la valeur n'est pas reliée.
- Croire le paramètre facultatif : il est exigé, sauf avec `required = false`.

## À retenir

- Le nom relie la valeur
- Il sert au mapping
