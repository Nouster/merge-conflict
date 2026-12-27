---
mot: OVERRIDE
titre: "Surcharge de configuration"
niveau: 3
voir_aussi: [STATEFUL, ENDPOINT, PREFIX]
docs:
  - titre: "Docker Docs – Surcharge de configuration"
    url: https://docs.docker.com/compose/how-tos/startup-order/
defis:
  - affirmation: "Une surcharge ne remplace que les clés citées."
    reponse: vrai
    explication: "Un **override** remplace une partie de la configuration pour un contexte donné."
    phrase: "Remplace des valeurs."
  - affirmation: "Une surcharge remplace tout le fichier d'origine."
    reponse: faux
    explication: "Plusieurs surcharges rendent l'ordre difficile à suivre."
    phrase: "Ce n'est pas une copie complète : seules les clés citées changent."
---

## Définition

Un **override** remplace une partie de la configuration pour un contexte donné.

## Analogie

Un correctif posé sur le modèle.

## En pratique

```yaml
services:
  api:
    environment:
      LOG_LEVEL: debug
```

## Pièges courants

- Ce n'est pas une copie complète : seules les clés citées changent.
- Plusieurs surcharges rendent l'ordre difficile à suivre.

## À retenir

- Remplace des valeurs.
- La dernière gagne.
