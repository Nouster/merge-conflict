---
mot: SPI
titre: "SPI (Service Provider Interface)"
niveau: 3
voir_aussi: ["CLOUD", "MDC"]
docs:
  - titre: "Spring Boot – Auto-configuration"
    url: https://docs.spring.io/spring-boot/reference/using/auto-configuration.html
defis:
  - affirmation: "Un ServiceLoader charge les implémentations listées dans META-INF/services."
    reponse: vrai
    explication: "Le fichier porte le nom de l'interface."
    phrase: "La découverte passe par META-INF/services"
  - affirmation: "SPI est une annotation qui active un bean Spring."
    reponse: faux
    explication: "C'est un mécanisme Java de fournisseurs, sans annotation."
    phrase: "Oublier le constructeur sans argument : `ServiceLoader` ne peut pas créer l'objet."
---

## Définition

Mécanisme Java qui permet de **charger des implémentations** d'une interface sans les coder en dur. Le `ServiceLoader` lit les noms de classes listés dans `META-INF/services`.

## Analogie

Un annuaire de prestataires : on choisit parmi ceux qui se sont inscrits.

## En pratique

```text
META-INF/services/com.exemple.Plugin
com.exemple.PluginImpl # l'implémentation à charger
```

## Pièges courants

- Oublier le constructeur sans argument : `ServiceLoader` ne peut pas créer l'objet.
- Oublier le fichier de `META-INF/services` : l'implémentation reste invisible.

## À retenir

- La découverte passe par META-INF/services
- L'implémentation change sans modifier le code appelant
