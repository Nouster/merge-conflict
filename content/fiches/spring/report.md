---
mot: REPORT
titre: "Rapport d'auto-configuration"
niveau: 3
voir_aussi: ["WEB", "BEANS"]
docs:
  - titre: "Spring Boot – Auto-configuration"
    url: https://docs.spring.io/spring-boot/reference/using/auto-configuration.html
defis:
  - affirmation: "debug=true affiche le rapport des auto-configurations au démarrage."
    reponse: vrai
    explication: "Ce rapport explique quelles configurations sont activées."
    phrase: "debug=true affiche le rapport"
  - affirmation: "Le rapport des conditions est toujours affiché sans configuration."
    reponse: faux
    explication: "Il faut activer debug pour le voir."
    phrase: "debug=true affiche le rapport"
---

## Définition

Rapport produit au démarrage avec `debug=true`, qui liste chaque **auto-configuration** appliquée ou refusée et **la condition** en cause.

## Analogie

Le relevé d'une caisse qui explique pourquoi chaque article est passé ou non.

## En pratique

```properties
# affiche le rapport des conditions au démarrage
debug=true
```

## Pièges courants

- Lire chaque ligne comme un bug : une configuration refusée est souvent normale.
- Chercher un fichier à créer : `--debug` au lancement suffit.

## À retenir

- debug=true affiche le rapport
- Chaque ligne indique une condition satisfaite ou non
