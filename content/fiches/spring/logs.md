---
mot: LOGS
titre: "Logs"
niveau: 1
voir_aussi: ["ERROR", "PATCH"]
docs:
  - titre: "Spring Framework – The IoC Container"
    url: https://docs.spring.io/spring-framework/reference/core/beans.html
defis:
  - affirmation: "Les logs horodatés aident à reconstituer l'ordre des événements."
    reponse: vrai
    explication: "L'heure permet de classer les traces."
    phrase: "Les logs sont horodatés"
  - affirmation: "Les logs sont la sauvegarde des données de la base."
    reponse: faux
    explication: "Ce sont des traces, pas des sauvegardes."
    phrase: "Les logs sont inutiles en production"
---

## Définition

Traces **horodatées** écrites par le programme, lues pour comprendre son comportement.

## Analogie

Comme le carnet de bord d'un chef qui note chaque service.

## En pratique

```bash
tail -f app.log # suit les logs en direct
```

## Pièges courants

- Les logs sont inutiles en production
- Un log ne contient jamais d'erreur

## À retenir

- Les logs sont horodatés
- tail -f les suit en direct
