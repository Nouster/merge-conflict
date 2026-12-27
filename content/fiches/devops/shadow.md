---
mot: SHADOW
titre: "Trafic miroir"
niveau: 2
voir_aussi: [DORA, SONARQUBE, CVE]
docs:
  - titre: "martinfowler.com – Trafic miroir"
    url: https://martinfowler.com/articles/patterns-legacy-displacement/dark-launching.html
defis:
  - affirmation: "Les réponses de la version miroir sont ignorées."
    reponse: vrai
    explication: "Le déploiement **shadow** envoie une copie des requêtes à la nouvelle version, dont les réponses sont jetées."
    phrase: "Copie du trafic."
  - affirmation: "Une version miroir ne peut avoir aucun effet."
    reponse: faux
    explication: "Elle double la charge sur les dépendances."
    phrase: "La version cachée peut quand même écrire ou envoyer des mails."
---

## Définition

Le déploiement **shadow** envoie une copie des requêtes à la nouvelle version, dont les réponses sont jetées.

## Analogie

Un stagiaire qui refait le travail à côté, sans le rendre.

## En pratique

```text
client vers v1 (répond) ; copie vers v2 (réponse ignorée)
```

## Pièges courants

- La version cachée peut quand même écrire ou envoyer des mails.
- Elle double la charge sur les dépendances.

## À retenir

- Copie du trafic.
- Sans effet visible.
