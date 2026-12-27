---
mot: CHAOS
titre: "Chaos engineering"
niveau: 3
voir_aussi: [STRESS, TIMEOUT, CRASH, HYPOTHESIS]
docs:
  - titre: "Principles of Chaos Engineering"
    url: https://principlesofchaos.org/
defis:
  - affirmation: "Une expérience de chaos part d'une hypothèse et peut être arrêtée."
    reponse: vrai
    explication: "C'est ce qui la rend sûre."
    phrase: "Une expérience a une hypothèse et un bouton d'arrêt."
  - affirmation: "Casser au hasard sans rien mesurer suffit."
    reponse: faux
    explication: "On n'apprend rien sans mesure."
    phrase: "Casser au hasard sans hypothèse ni mesure."
---

## Définition

Le chaos engineering **provoque volontairement des pannes pour vérifier qu'un système y résiste**. On part d'une hypothèse et on limite la zone touchée.

## Analogie

Un exercice d'évacuation : on déclenche l'alarme avant qu'il y ait un vrai feu.

## En pratique

```properties
# Chaos Monkey for Spring Boot
spring.profiles.active=chaos-monkey
chaos.monkey.enabled=true
# cible les appels des services
chaos.monkey.watcher.service=true
chaos.monkey.assaults.latency-active=true
```

## Pièges courants

- Casser au hasard sans hypothèse ni mesure.
- Commencer en production sans moyen d'arrêter l'expérience.

## À retenir

- Une expérience a une hypothèse et un bouton d'arrêt.
- On élargit la zone touchée petit à petit.
