---
mot: PLACEHOLDER
titre: "Espace réservé (placeholder)"
niveau: 1
voir_aussi: ["ARGS", "KEY"]
docs:
  - titre: "Spring Boot – Externalized Configuration"
    url: https://docs.spring.io/spring-boot/reference/features/external-config.html
defis:
  - affirmation: "${port:8080} utilise 8080 si port n'est pas défini."
    reponse: vrai
    explication: "La valeur après les deux-points sert de défaut."
    phrase: "Résolu au démarrage"
  - affirmation: "${...} ne fonctionne que dans les fichiers .java."
    reponse: faux
    explication: "Il fonctionne aussi dans les fichiers YAML et properties."
    phrase: "Le prendre pour une variable Java : Spring le remplace par une valeur de configuration."
---

## Définition

Un **placeholder** est une expression `${...}` que Spring remplace par une valeur de configuration.

## Analogie

Comme une case « Nom : ___ » sur un formulaire à remplir.

## En pratique

```yaml
app:
  nom: ${APP_NAME:demo} # demo si APP_NAME n'est pas défini
```

## Pièges courants

- Le prendre pour une variable Java : Spring le remplace par une valeur de configuration.
- Oublier la valeur par défaut : une clé absente bloque le démarrage.

## À retenir

- Résolu au démarrage
- Peut avoir une valeur par défaut
