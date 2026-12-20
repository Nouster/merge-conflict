---
mot: DEFAULTS
titre: Valeurs par défaut
niveau: 3
voir_aussi: [AUTOCONFIG, PROPERTIES, BACKOFF]
docs:
  - titre: Spring Boot – Common Application Properties
    url: https://docs.spring.io/spring-boot/appendix/application-properties/index.html
defis:
  - affirmation: "Il faut configurer le port pour que l'application démarre."
    reponse: faux
    explication: "Le port 8080 est la valeur par défaut."
    phrase: "Supposer qu'un défaut est identique entre deux versions de Boot : ils évoluent."
  - affirmation: "Boot choisit des valeurs raisonnables que chaque propriété peut remplacer."
    reponse: vrai
    explication: "C'est son approche."
    phrase: "Boot choisit, tu remplaces."
---

## Définition

Les **valeurs par défaut** sont les **choix que Boot fait quand on ne précise rien** : port 8080, serveur Tomcat, format JSON. Boot est « opinionated » : il décide pour toi, mais chaque choix se remplace.

## Analogie

Les réglages d'usine d'un appareil : il marche tout de suite, on ajuste ensuite.

## En pratique

```properties
# rien dans le fichier : l'appli écoute quand même sur 8080
# on remplace seulement ce qui change
server.port=9090
```

## Pièges courants

- Supposer qu'un défaut est identique entre deux versions de Boot : ils évoluent.
- Ne jamais regarder les défauts : une valeur « oubliée » est en fait celle de Boot.

## À retenir

- Boot choisit, tu remplaces.
- Les défauts sont listés dans la documentation.
