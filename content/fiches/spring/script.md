---
mot: SCRIPT
titre: "Script"
niveau: 1
voir_aussi: ["SETUP", "PROD"]
docs:
  - titre: "Spring Boot – Reference"
    url: https://docs.spring.io/spring-boot/index.html
defis:
  - affirmation: "Un script bash commence souvent par une ligne shebang qui indique l'interpréteur."
    reponse: vrai
    explication: "La ligne #! désigne le programme chargé de l'exécuter."
    phrase: "Un script est interprété"
  - affirmation: "Un script doit toujours être compilé avant d'être lancé."
    reponse: faux
    explication: "Un script est interprété directement par son interpréteur."
    phrase: "Un script doit être compilé avant exécution"
---

## Définition

Fichier de **commandes** exécuté ligne par ligne par un interpréteur, sans compilation préalable.

## Analogie

Comme une recette écrite étape par étape qu'on suit à la lettre.

## En pratique

```bash
#!/bin/bash
# lance le build Maven
mvn package
```

## Pièges courants

- Un script doit être compilé avant exécution
- Le shebang est un commentaire sans effet

## À retenir

- Un script est interprété
- Le shebang choisit l'interpréteur
