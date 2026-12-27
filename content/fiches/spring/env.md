---
mot: ENV
titre: "Variable d'environnement"
niveau: 1
voir_aussi: ["SETTING", "CONFIG"]
docs:
  - titre: "Spring Framework – Web on Servlet Stack"
    url: https://docs.spring.io/spring-framework/reference/web/webmvc.html
defis:
  - affirmation: "Une variable système peut remplacer une valeur de configuration Spring."
    reponse: vrai
    explication: "Spring lit les variables au démarrage."
    phrase: "Elle se lit au lancement"
  - affirmation: "Une variable d'environnement ne peut jamais être utilisée par Spring."
    reponse: faux
    explication: "Spring les lit comme source de réglages."
    phrase: "Une variable env est un fichier"
---

## Définition

Valeur **système** lue au lancement du programme, qui peut remplacer un réglage.

## Analogie

Comme une consigne écrite sur le tableau de la cuisine le jour J.

## En pratique

```bash
export SPRING_PROFILES_ACTIVE=prod # lue au démarrage
```

## Pièges courants

- Une variable env est un fichier
- Elle se modifie pendant l'exécution

## À retenir

- Elle se lit au lancement
- Elle surcharge un réglage
