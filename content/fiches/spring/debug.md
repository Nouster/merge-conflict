---
mot: DEBUG
titre: Debug
niveau: 3
voir_aussi: [AUTOCONFIG, FAILURE, CONDITIONAL]
docs:
  - titre: Spring Boot – Auto-configuration report
    url: https://docs.spring.io/spring-boot/reference/using/auto-configuration.html#using.auto-configuration.troubleshooting
defis:
  - affirmation: "`--debug` ouvre un débogueur pas à pas dans l'IDE."
    reponse: faux
    explication: "Il active un journal détaillé dont le rapport d'auto-configuration."
    phrase: "Laisser `debug=true` en production : le journal devient énorme."
  - affirmation: "`--debug` affiche quelles auto-configurations ont été appliquées ou écartées."
    reponse: vrai
    explication: "C'est le « Conditions Evaluation Report »."
    phrase: "Journal détaillé de l'auto-configuration."
---

## Définition

L'option **`--debug`** (ou `debug=true`) **active un journal détaillé de Boot**, dont le « Conditions Evaluation Report » : pour chaque auto-configuration, ce qui a été appliqué (`Positive matches`) ou écarté (`Negative matches`).

## Analogie

Allumer les lumières d'un entrepôt : on voit enfin pourquoi un rayon est vide.

## En pratique

```bash
java -jar app.jar --debug      # affiche Positive matches et Negative matches
```

## Pièges courants

- Laisser `debug=true` en production : le journal devient énorme.
- Le confondre avec un débogueur d'IDE : il n'arrête rien.

## À retenir

- Journal détaillé de l'auto-configuration.
- Positive et negative matches.
