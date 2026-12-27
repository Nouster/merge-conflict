---
mot: THREAT
titre: "Menace"
niveau: 1
voir_aussi: [RISK, ATTACKER, VULNERABILITY]
docs:
  - titre: ANSSI – Glossaire
    url: https://cyber.gouv.fr/glossaire
  - titre: MITRE ATT&CK
    url: https://attack.mitre.org/
defis:
  - affirmation: "Une menace et une vulnérabilité désignent la même chose."
    reponse: faux
    explication: "La menace agit, la vulnérabilité est la faiblesse."
    phrase: "Une menace est un danger possible, pas une faille."
  - affirmation: "On priorise selon la probabilité et l'impact."
    reponse: vrai
    explication: "On traite d'abord les risques les plus lourds."
    phrase: "Le risque combine la probabilité et l'impact."
---

## Définition

Une **threat** (menace) est **tout ce qui pourrait causer un dommage** : attaquant, erreur, sinistre. Elle exploite une vulnérabilité ; leur rencontre crée le risque.

## Analogie

Le cambrioleur est la menace, la fenêtre ouverte est la faille.

## En pratique

```yaml
menace: vol d'ordinateur portable
vulnerabilite: disque non chiffré
parade: chiffrement du disque
```

## Pièges courants

- Confondre menace et vulnérabilité.
- Oublier les erreurs internes, involontaires.

## À retenir

- Une menace est un danger possible, pas une faille.
- Le risque combine la probabilité et l'impact.
