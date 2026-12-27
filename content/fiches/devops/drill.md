---
mot: DRILL
titre: "Exercice de panne"
niveau: 3
voir_aussi: [BLAMELESS, POSTMORTEM, FATIGUE]
docs:
  - titre: "Google SRE – Exercice de panne"
    url: https://sre.google/sre-book/testing-reliability/
defis:
  - affirmation: "Un exercice de restauration révèle les oublis."
    reponse: vrai
    explication: "Un **drill** répète une panne ou une restauration pour vérifier qu'on sait y répondre."
    phrase: "Répéter avant la vraie panne."
  - affirmation: "Sans panne réelle, un exercice est inutile."
    reponse: faux
    explication: "Sans compte rendu, on n'apprend rien."
    phrase: "Un exercice n'est pas inutile parce que rien ne casse : il révèle les oublis."
---

## Définition

Un **drill** répète une panne ou une restauration pour vérifier qu'on sait y répondre.

## Analogie

L'exercice d'évacuation incendie.

## En pratique

```text
jeudi 10 h : restaurer la base sur un environnement isolé, chronométrer
```

## Pièges courants

- Un exercice n'est pas inutile parce que rien ne casse : il révèle les oublis.
- Sans compte rendu, on n'apprend rien.

## À retenir

- Répéter avant la vraie panne.
- Mesurer le temps.
