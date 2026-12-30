---
mot: LOCALE
titre: Locale
niveau: 3
voir_aussi: []
docs:
- titre: Documentation Locale
  url: https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-servlet/localeresolver.html
defis:
- affirmation: Les messages traduits sont choisis selon la Locale.
  reponse: vrai
  explication: Spring MVC peut déduire la langue de l'en-tête Accept-Language.
  phrase: Spring MVC peut déduire la langue de l'en-tête Accept-Language.
- affirmation: La Locale indique le fuseau horaire de l'utilisateur.
  reponse: faux
  explication: Les placer dans des fichiers messages par langue.
  phrase: 'Écrire les textes en dur dans le code : les placer dans des fichiers messages par langue.'
---

## Définition

Une Locale désigne **une langue et éventuellement une région**. Spring s'en sert pour choisir les messages et les formats adaptés à l'utilisateur.

## Analogie

Le serveur d'un hôtel qui tend la carte dans la langue du client.

## En Java

```java
@GetMapping("/bonjour")
String bonjour(Locale locale) { // déduite de la requête
    return messages.getMessage("hello", null, locale);
}
```

## Pièges courants

- Écrire les textes en dur dans le code : les placer dans des fichiers messages par langue.
- Confondre langue et fuseau horaire : la Locale ne dit rien du fuseau.

## À retenir

- Spring MVC peut déduire la langue de l'en-tête Accept-Language.
- Elle combine une langue et parfois une région.
