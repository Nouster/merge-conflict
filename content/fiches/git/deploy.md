---
mot: DEPLOY
titre: Déploiement
niveau: 2
voir_aussi: [RELEASE, TAG, PROD, TRUNK]
docs:
  - titre: Atlassian – Déploiement continu
    url: https://www.atlassian.com/fr/continuous-delivery/continuous-deployment
defis:
  - affirmation: "On déploie une branche, pas un commit précis."
    reponse: faux
    explication: "On déploie un commit ou un tag précis : on sait exactement ce qui tourne."
    phrase: "Déployer « la branche main » sans savoir quel commit : impossible de revenir en arrière proprement."
  - affirmation: "Un tag permet de déclencher un déploiement."
    reponse: vrai
    explication: "C'est la pratique de nombreuses équipes."
    phrase: "Un commit ou un tag précis."
---

## Définition

Le **déploiement** est la **mise en service d'une version** : un tag ou un commit précis. On sait ainsi **exactement ce qui tourne** et on peut **revenir à la version précédente**.

## Analogie

Mettre un nouveau menu en cuisine : on sait quelle carte est servie, et on peut remettre l'ancienne.

## En pratique

```bash
git tag v1.4.0 && git push origin v1.4.0     # un workflow peut se déclencher sur ce tag
git describe --tags                           # quelle version est sur ce commit ?
```

## Pièges courants

- Déployer « la branche main » sans savoir quel commit : impossible de revenir en arrière proprement.
- Déployer sans tag : on ne sait plus ce qui est en production.

## À retenir

- Un commit ou un tag précis.
- Prévoir le retour en arrière.
