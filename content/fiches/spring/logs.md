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
    phrase: "Les logs sont horodatés"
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

- Les couper en production : c'est là qu'ils servent le plus.
- Tout garder sans limite : le disque finit par se remplir.

## À retenir

- Les logs sont horodatés
- tail -f les suit en direct
