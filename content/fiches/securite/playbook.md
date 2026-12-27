---
mot: PLAYBOOK
titre: "Playbook"
niveau: 3
voir_aussi: [TRIAGE, CONTAIN, RECOVER, ALERT]
docs:
  - titre: "NIST SP 800-61 – Incident Response"
    url: https://csrc.nist.gov/pubs/sp/800/61/r3/final
defis:
  - affirmation: "Un playbook s'écrit pendant la crise."
    reponse: faux
    explication: "Il se prépare avant."
    phrase: "Un playbook se prépare à l'avance."
  - affirmation: "Un playbook décrit les étapes à suivre pour un type d'incident."
    reponse: vrai
    explication: "Il évite d'improviser."
    phrase: "Un playbook guide la réponse."
---

## Définition

Un **playbook** est la **marche à suivre écrite à l'avance** pour un type d'incident : qui prévenir, quoi couper, quoi vérifier. Il évite d'improviser sous stress.

## Analogie

La fiche d'évacuation affichée au mur : on ne l'invente pas pendant l'incendie.

## En pratique

```yaml
playbook: compte-compromis
etapes:
  - couper les sessions ouvertes
  - changer le mot de passe et les clés
  - relire les journaux des 30 derniers jours
  - prévenir la personne concernée
```

## Pièges courants

- Le ranger dans un système qui sera indisponible pendant l'incident.
- Ne jamais le répéter en exercice.

## À retenir

- Un playbook se prépare à l'avance.
- Un playbook guide la réponse.
- Étapes écrites à l'avance.
